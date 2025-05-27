import { AuthRepository } from '../infrastructure/repositories/AuthRepository';
import { Account } from '../domain/Account';
import { sign } from 'hono/jwt';
import type { Role } from '../../../shared/enums/Role'; 
import { user } from '../../../db/schema/User';
import { UserRepository } from '../../users/infrastructure/repositories/UserRepository';

export class AuthService {
  private readonly authRepository = new AuthRepository();
  private readonly userRepository = new UserRepository();
  private readonly jwtSecret = process.env.JWT_SECRET!; // Asegúrate de tener esta env var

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

    return account;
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
