import { AuthRepository } from '../infrastructure/repositories/AuthRepository';
import { Account } from '../domain/Account';
import { sign } from 'hono/jwt';
import { role, type Role } from '../../../shared/enums/Role'; 
import { user } from '../../../db/schema/User';
import { UserRepository } from '../../users/infrastructure/repositories/UserRepository';
import { OAuth2Client } from 'google-auth-library';
import { createUser } from '../../users/application/user_service';

const client = new OAuth2Client();
export class AuthService {
  private readonly authRepository = new AuthRepository();
  private readonly userRepository = new UserRepository();
  private readonly jwtSecret = process.env.JWT_SECRET!; // Asegúrate de tener esta env var
  async decodeGoogleToken(idToken: string) {
    try {
      const ticket = await client.verifyIdToken({ idToken });
      const payload = ticket.getPayload();
      //imprimimos el payload en la termina
      //console.log('Google token payload:', payload);

      return payload || null;
    } catch (err) {
      console.error('Token verification failed:', err);
      return null;
    }
  }
  async findOrCreateUserFromGoogle(payload: any) {
    const { email, name, family_name, picture, sub: googleId } = payload;

    let account = await this.authRepository.findByEmail(email);

    if (account) {
      if (!account.isActive) throw new Error('Account inactive');

      // Actualizar googleId y oauthProvider si no están seteados o cambiaron
      if (account.googleId !== googleId || account.oauthProvider !== 'google') {
        account = await this.authRepository.update(account.id, {googleId,oauthProvider: 'google',});
      }
    } else {
      // Crear nuevo auth
      const newAuth = {
        email,
        username: email.split('@')[0],
        password: '', // Password must be a string, use empty string for OAuth accounts
        role: "GUEST" as Role, // Asignar rol GUEST por defecto
        isActive: true,
        googleId,
        oauthProvider: 'google',
      };

      account = await this.authRepository.createAccount(newAuth);

      // Crear nuevo user
      const newUser = {
        lastname: family_name || 'N/A',
        name: name || 'N/A',
        documentType: undefined,
        documentID: undefined,
        phoneNumber: undefined,
        birthDate: undefined,
        gender: undefined,
        address: undefined,
        profilePictureURL: picture || undefined,
        accountID: account.id,
      };

      await createUser(newUser);
    }

    // Cargar usuario
    const user = await this.userRepository.findByAccountID(account.id);

    return { account, user };
  }
  async register(data: { email: string; password: string; role: Role; username: string; }): Promise<Account> {
    const existing = await this.authRepository.findByEmail(data.email);
    if (existing) {
      throw new Error('Email already registered');
    }

    const existingUsername = await this.authRepository.findByUsername(data.username);
    if (existingUsername) {
      throw new Error('Username already registered');
    }

    const hashedPassword = await Bun.password.hash(data.password);

    const account = await this.authRepository.createAccount({
      email: data.email,
      password: hashedPassword,
      username: data.username,
      role: data.role,
      isActive: true
    });

    // Crear nuevo user al registrado
      const newUser = {
        lastname: 'N/A',
        name: 'N/A',
        documentType: undefined,
        documentID: undefined,
        phoneNumber: undefined,
        birthDate: undefined,
        gender: undefined,
        address: undefined,
        profilePictureURL: undefined,
        accountID: account.id,
      };

      await createUser(newUser);

    return account;
  }
  async createJWT(payload: { id: number; email: string; role: string }) {
    return await sign(
      {
        sub: payload.id,
        email: payload.email,
        role: payload.role,
      },
      this.jwtSecret,
      'HS256'
    );
  }

  async login(email: string, password: string): Promise<{ 
    token: string;
    account: {
      email: string;
      role: Role;
    };
    user: {
      id: number;
      name: string;
      lastname: string;
    } | null;
  }> {
    const account = await this.authRepository.findByEmail(email);
    if (!account || !account.isActive) {
      throw new Error('Invalid credentials');
    }
    const isMatch = await Bun.password.verify(password, account.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    const user = await this.userRepository.findByAccountID(account.id);

    const payload = {
      sub: account.id,
      email: account.email,
      role: account.role,
    };

    const token = await sign(payload, this.jwtSecret, 'HS256');
    
    return { 
      token, 
      account: {
        email: account?.email,
        role: account?.role
      },
      user: user
        ? {
            id: user.id,
            name: user.name,
            lastname: user.lastname
          }
        : null
    };
  }
  async getUserByAccountID(accountID: number) {
    return await this.userRepository.findByAccountID(accountID);
  }
}
