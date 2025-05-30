import { memberInsertSchema, memberUpdateSchema } from "../../../db/schema/Member";
import type { SearchMembersDto } from "../dto/SearchMembersDto";
import type { MemberSummary } from "../dto/MemberSumaryForOp";
/** Devuelve todos los miembros */
export declare const getAllMembers: () => import("drizzle-orm/mysql-core").MySqlSelectBase<"member", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "member";
        dataType: "number";
        columnType: "MySqlBigInt53";
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    subCode: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "subCode";
        tableName: "member";
        dataType: "string";
        columnType: "MySqlVarChar";
        data: string;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    isActive: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "isActive";
        tableName: "member";
        dataType: "boolean";
        columnType: "MySqlBoolean";
        data: boolean;
        driverParam: number | boolean;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    memberTypeId: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "member_type_id";
        tableName: "member";
        dataType: "number";
        columnType: "MySqlBigInt53";
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
}, "single", import("drizzle-orm/mysql2").MySql2PreparedQueryHKT, Record<"member", "not-null">, false, never, {
    id: number;
    subCode: string;
    isActive: boolean;
    memberTypeId: number;
}[], {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "member";
        dataType: "number";
        columnType: "MySqlBigInt53";
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: true;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    subCode: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "subCode";
        tableName: "member";
        dataType: "string";
        columnType: "MySqlVarChar";
        data: string;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: [string, ...string[]];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    isActive: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "isActive";
        tableName: "member";
        dataType: "boolean";
        columnType: "MySqlBoolean";
        data: boolean;
        driverParam: number | boolean;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    memberTypeId: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "member_type_id";
        tableName: "member";
        dataType: "number";
        columnType: "MySqlBigInt53";
        data: number;
        driverParam: string | number;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
}>;
/** Devuelve un miembro por su ID (usuario.id), o null si no existe */
export declare const getMemberById: (id: number) => Promise<{
    id: number;
    subCode: string;
    isActive: boolean;
    memberTypeId: number;
}>;
/** Crea un nuevo miembro */
export declare const createMember: (data: typeof memberInsertSchema._input) => Promise<{
    id: number;
    subCode: string;
    isActive: boolean;
    memberTypeId: number;
}>;
/** Actualiza un miembro existente */
export declare const updateMember: (id: number, data: Partial<typeof memberUpdateSchema._input>) => Promise<void>;
/** Elimina un miembro por su ID */
export declare const deleteMember: (id: number) => Promise<void>;
/**
 * Busca miembros de tipo "TITULAR" según criterios opcionales.
 * Cada campo se usa con LIKE '%valor%' si se provee.
 * Además devuelve el ID de la membresía activa (endDate IS NULL).
 */
export declare const searchTitularMembers: (criteria: SearchMembersDto) => Promise<MemberSummary[]>;
/**
 * Dado el accountID (Auth.sub del JWT), verifica si el miembro
 * asociado ya pagó la cuota de ingreso.
 *
 * - Si la membresía está en PRE_ADMITTED, retorna false (no pagó).
 * - En cualquier otro estado (ACTIVE, ON_REVISION, ENDED), retorna true.
 */
export declare const checkFirstPaymentPending: (accountID: number) => Promise<boolean>;
