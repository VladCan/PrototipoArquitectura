// src/middlewares/auditMiddleware.ts
import { logAuditory } from "../utils/logAuditory";
import { getUserIdFromRequest } from "../utils/auth";
import type { MiddlewareHandler } from "hono";
import type { Action } from "../enums/Action";

export const auditMiddleware = (
  action: Action,
  table: string,
): MiddlewareHandler => {
  return async (c, next) => {
    await next(); // ejecuta el handler primero

    const accountId = getUserIdFromRequest(c);
    const param = c.req.param("id") || c.req.param("fileName");

    const rowId = Number(param);
    if (isNaN(rowId)) {
      console.warn("[AUDIT] No se pudo obtener un ID numérico de la ruta.");
      return;
    }

    await logAuditory({
      table,
      field: "*", // campo genérico si no se sabe cuál
      previousValue: null,
      postValue: null,
      rowId,
      action,
      accountId,
    });
  };
};
