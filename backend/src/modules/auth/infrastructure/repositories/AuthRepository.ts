import { db } from '../../../../db'; 
import { auth } from '../../../../db/schema/Auth'; 
import { eq } from 'drizzle-orm';
import { Account } from '../../domain/Account';
import type { Role } from '../../../../shared/enums/Role'; 

export class AuthRepository {
  async update(id: number, data: Partial<Account>): Promise<Account> {
    // Supongamos que usas un query builder o directamente SQL con Bun / Drizzle ORM o cualquier librería.

    // Ejemplo con Drizzle ORM para MySQL (por ejemplo):
    const result = await db
      .update(auth)
      .set(data)
      .where(eq(auth.id, id));

    if (result!) {
      throw new Error(`Auth with id ${id} not found`);
    }
    // Optionally, fetch the updated account to return it
    const updated = await this.findById?.(id);
    if (!updated) {
      throw new Error(`Failed to fetch updated Auth with id ${id}`);
    }
    return updated;
  }
  async findById(id: number): Promise<Account | null> {
    const result = await db.select().from(auth).where(eq(auth.id, id)).limit(1);
    if (result.length === 0) return null;

    const row = result[0];
    if (!row) return null;
    return new Account(row.id, row.email, row.password ?? '', row.username ?? '', row.role as Role, row.isActive, row.googleId ?? '', row.oauthProvider ?? '');
  }
  async findByEmail(email: string): Promise<Account | null> {
    const result = await db.select().from(auth).where(eq(auth.email, email)).limit(1);
    if (result.length === 0) return null;

    const row = result[0];
    if (!row) return null;
    return new Account(row.id, row.email, row.password ?? '',row.username, row.role as Role, row.isActive,row.googleId ?? '', row.oauthProvider ?? '');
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
