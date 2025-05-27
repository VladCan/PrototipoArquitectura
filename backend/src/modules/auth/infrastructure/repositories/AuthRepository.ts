import { db } from '../../../../db'; 
import { auth } from '../../../../db/schema/Auth'; 
import { eq } from 'drizzle-orm';
import { Account } from '../../domain/Account';
import type { Role } from '../../../../shared/enums/Role'; 

export class AuthRepository {
  async findByEmail(email: string): Promise<Account | null> {
    const result = await db.select().from(auth).where(eq(auth.email, email)).limit(1);
    if (result.length === 0) return null;

    const row = result[0];
    if (!row) return null;
    return new Account(row.id, row.email, row.password ?? '',row.username, row.role as Role, row.isActive);
  }
  async findByGoogleId(googleId: string): Promise<Account | null> {
    const result = await db.select().from(auth).where(eq(auth.googleId, googleId)).limit(1);
    if (result.length === 0) return null;

    const row = result[0];
    if (!row) return null;

    return new Account(row.id, row.email, row.password ?? '', row.username ?? '', row.role as Role, row.isActive);
  }
  async findByUsername(username: string): Promise<Account | null> {
    const result = await db.select().from(auth).where(eq(auth.username, username)).limit(1);
    if (result.length === 0) return null;

    const row = result[0];
    if (!row) return null;
    return new Account(row.id, row.email, row.password ?? '',row.username, row.role as Role, row.isActive);
  }

  async createAccount(data: {
    email: string;
    password: string;
    username: string;
    role: Role;
    isActive: boolean;
    googleId?: string;
    oauthProvider?: string,
  }): Promise<Account> {
    const inserted = await db.insert(auth).values(data);
    const created = await this.findByEmail(data.email);
    if (!created) throw new Error('Failed to create account');
    return created;
  }
}
