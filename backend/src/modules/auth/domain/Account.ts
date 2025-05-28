import type { Role } from "../../../shared/enums/Role";

export class Account {
  constructor(
    public readonly id: number,
    public readonly email: string,
    public password: string,
    public username: string,
    public role: Role,
    public isActive: boolean,
    public googleId: string = '',
    public oauthProvider: string = 'google', // Por defecto, puede ser 'google', 'github', etc.
  ) {}

  deactivate() {
    this.isActive = false;
  }
}
