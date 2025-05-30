import { z } from 'zod';
export declare const memberInclusionRequest: import("drizzle-orm/mysql-core").MySqlTableWithColumns<{
    name: "member_inclusion_request";
    schema: undefined;
    columns: {
        id: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "id";
            tableName: "member_inclusion_request";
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
        newMemberType: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "newMemberType";
            tableName: "member_inclusion_request";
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
export declare const memberInclusionRequestInsertSchema: import("drizzle-zod").BuildSchema<"insert", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "member_inclusion_request";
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
    newMemberType: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "newMemberType";
        tableName: "member_inclusion_request";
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
}, {
    id: z.ZodNumber;
    newMemberType: z.ZodNumber;
}>;
export declare const memberInclusionRequestSelectSchema: import("drizzle-zod").BuildSchema<"select", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "member_inclusion_request";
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
    newMemberType: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "newMemberType";
        tableName: "member_inclusion_request";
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
export declare const memberInclusionRequestUpdateSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodNumber>;
    newMemberType: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id?: number | undefined;
    newMemberType?: number | undefined;
}, {
    id?: number | undefined;
    newMemberType?: number | undefined;
}>;
