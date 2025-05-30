import { employeeInsertSchema, employeeUpdateSchema } from "../../../db/schema/Employee";
/**
 * Devuelve todos los empleados
 */
export declare const getAllEmployees: () => import("drizzle-orm/mysql-core").MySqlSelectBase<"employee", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "employee";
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
    position: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "position";
        tableName: "employee";
        dataType: "string";
        columnType: "MySqlEnumColumn";
        data: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ["ADMIN", "MEMBER", "GUEST", "EVENTS", "SPORTS", "MEMBERSHIP"];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    salary: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "salary";
        tableName: "employee";
        dataType: "number";
        columnType: "MySqlFloat";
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
    active: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "active";
        tableName: "employee";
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
}, "single", import("drizzle-orm/mysql2").MySql2PreparedQueryHKT, Record<"employee", "not-null">, false, never, {
    id: number;
    position: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
    salary: number;
    active: boolean;
}[], {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "employee";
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
    position: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "position";
        tableName: "employee";
        dataType: "string";
        columnType: "MySqlEnumColumn";
        data: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
        driverParam: string;
        notNull: true;
        hasDefault: false;
        isPrimaryKey: false;
        isAutoincrement: false;
        hasRuntimeDefault: false;
        enumValues: ["ADMIN", "MEMBER", "GUEST", "EVENTS", "SPORTS", "MEMBERSHIP"];
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    salary: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "salary";
        tableName: "employee";
        dataType: "number";
        columnType: "MySqlFloat";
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
    active: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "active";
        tableName: "employee";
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
}>;
/**
 * Devuelve un empleado por su ID (que coincide con user.id), o null si no existe
 */
export declare const getEmployeeById: (id: number) => Promise<{
    id: number;
    position: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
    salary: number;
    active: boolean;
}>;
/**
 * Crea un nuevo empleado (debe existir el user con el ID dado)
 */
export declare const createEmployee: (data: typeof employeeInsertSchema._input) => Promise<{
    id: number;
    position: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
    salary: number;
    active: boolean;
}>;
/**
 * Actualiza un empleado existente
 */
export declare const updateEmployee: (id: number, data: Partial<typeof employeeUpdateSchema._input>) => Promise<void>;
/**
 * Elimina un empleado por su ID
 */
export declare const deleteEmployee: (id: number) => Promise<void>;
