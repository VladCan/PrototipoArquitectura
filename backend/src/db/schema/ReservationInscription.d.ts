import { z } from 'zod';
export declare const reservationInscription: import("drizzle-orm/mysql-core").MySqlTableWithColumns<{
    name: "reservation_inscription";
    schema: undefined;
    columns: {
        id: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "id";
            tableName: "reservation_inscription";
            dataType: "number";
            columnType: "MySqlSerial";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: true;
            isAutoincrement: true;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        isCancelled: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "is_cancelled";
            tableName: "reservation_inscription";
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
        reservationId: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "reservation_id";
            tableName: "reservation_inscription";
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
        inscriptionXUser: import("drizzle-orm/mysql-core").MySqlColumn<{
            name: "inscription_x_user";
            tableName: "reservation_inscription";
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
export declare const reservationInscriptionInsertSchema: z.ZodObject<Omit<{
    id: z.ZodOptional<z.ZodNumber>;
    isCancelled: z.ZodBoolean;
    reservationId: z.ZodNumber;
    inscriptionXUser: z.ZodNumber;
}, "reservationId" | "inscriptionXUser">, "strip", z.ZodTypeAny, {
    isCancelled: boolean;
    id?: number | undefined;
}, {
    isCancelled: boolean;
    id?: number | undefined;
}>;
export declare const reservationInscriptionSelectSchema: import("drizzle-zod").BuildSchema<"select", {
    id: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "id";
        tableName: "reservation_inscription";
        dataType: "number";
        columnType: "MySqlSerial";
        data: number;
        driverParam: number;
        notNull: true;
        hasDefault: true;
        isPrimaryKey: true;
        isAutoincrement: true;
        hasRuntimeDefault: false;
        enumValues: undefined;
        baseColumn: never;
        identity: undefined;
        generated: undefined;
    }, {}, {}>;
    isCancelled: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "is_cancelled";
        tableName: "reservation_inscription";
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
    reservationId: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "reservation_id";
        tableName: "reservation_inscription";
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
    inscriptionXUser: import("drizzle-orm/mysql-core").MySqlColumn<{
        name: "inscription_x_user";
        tableName: "reservation_inscription";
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
export declare const reservationInscriptionUpdateSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    isCancelled: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id?: number | undefined;
    isCancelled?: boolean | undefined;
}, {
    id?: number | undefined;
    isCancelled?: boolean | undefined;
}>;
