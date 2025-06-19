// src/utils/auth.ts
import type { Context } from "hono";

export function getUserIdFromRequest(c: Context): number {
  const account = c.get("account");
  if (!account || typeof account.userId !== "number") {
    throw new Error("Usuario no autenticado o userId inválido");
  }
  return account.userId;
}
