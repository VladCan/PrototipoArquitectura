import { z } from 'zod';
export declare const inscriptionXUser: import("drizzle-orm/mysql-core").MySqlTableWithColumns<{
    name: "inscription_x_user";
    schema: undefined;
    columns: {
        id: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "id";
            tableName: "inscription_x_user";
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
        isCancelled: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "is_cancelled";
            tableName: "inscription_x_user";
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
        userId: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "user_id";
            tableName: "inscription_x_user";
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
    };
    dialect: "mysql";
}>;
export declare const inscriptionXUserInsertSchema: z.ZodObject<Omit<{
    id: z.ZodNumber;
    isCancelled: z.ZodBoolean;
    userId: z.ZodNumber;
}, "id">, "strip", z.ZodTypeAny, {
    userId: number;
    isCancelled: boolean;
}, {
    userId: number;
    isCancelled: boolean;
}>;
export declare const inscriptionXUserSelectSchema: import("drizzle-zod").BuildSchema<"select", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "inscription_x_user";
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
    isCancelled: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "is_cancelled";
        tableName: "inscription_x_user";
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
    userId: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "user_id";
        tableName: "inscription_x_user";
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
}, undefined>;
export declare const inscriptionXUserUpdateSchema: z.ZodObject<{
    userId: z.ZodOptional<z.ZodNumber>;
    isCancelled: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    userId?: number | undefined;
    isCancelled?: boolean | undefined;
}, {
    userId?: number | undefined;
    isCancelled?: boolean | undefined;
}>;
