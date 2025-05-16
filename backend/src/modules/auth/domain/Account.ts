import type { Role } from "../../../shared/enums/Role";

export class Account {
  constructor(
    public readonly id: number,
    public readonly email: string,
    public password: string,
    public username: string,
    public role: Role,
    public isActive: boolean,
  ) {}

  deactivate() {
    this.isActive = false;
  }
}
