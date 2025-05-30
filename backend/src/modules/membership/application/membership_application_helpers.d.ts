import { type ExtractTablesWithRelations } from "drizzle-orm";
import type { CreateMembershipApplicationDto, InclusionDto } from "../dto/CreateMembershipApplicationDto";
import type { MySqlTransaction } from "drizzle-orm/mysql-core";
import type { MySql2QueryResultHKT, MySql2PreparedQueryHKT } from "drizzle-orm/mysql2";
/** Paso 1: crea un MemberRequest y devuelve su ID */
export declare function createMemberRequest(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, reason: string): Promise<number>;
/** Paso 2: busca un MemberType por nombre (LIKE) y lo devuelve */
export declare function findMemberType(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, nameLike: string): Promise<{
    id: number;
    name: string;
    description: string;
    inclusionCost: number;
    exclusionCost: number;
    canPayAndRegister: boolean;
    costInMembershipFee: number;
}>;
/** Paso 3: inserta el MemberInclusionRequest asociado a un requestId */
export declare function addInclusion(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, requestId: number, inclusion: CreateMembershipApplicationDto["inclusion"], typeId: number): Promise<void>;
/** Paso 4: inserta una recomendación y devuelve su ID */
export declare function addRecommendation(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, rec: CreateMembershipApplicationDto["recommendation1"] | CreateMembershipApplicationDto["recommendation2"]): Promise<number>;
type ApplicationMeta = {
    applicantJobInfo: string;
    accountID: number;
    accountPosiblyPartnerID: number | undefined;
};
/** Paso 5: inserta el registro final en membershipApplication */
export declare function addApplicationRecord(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, requestId: number, partnerRequestId: number | null, rec1Id: number, rec2Id: number, meta: ApplicationMeta): Promise<void>;
/** Helper: crea o actualiza un registro en `user` basado en los datos de inclusión */
export declare function upsertUserFromInclusion(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, accountID: number, inc: InclusionDto): Promise<number | undefined>;
/** Inserta un nuevo miembro con el userId y tipo */
export declare function insertMemberFromUser(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, userId: number, memberTypeId: number, membershipCode: string, memberIndex: number): Promise<void>;
/** Paso C: crea un registro de membership y lo devuelve */
export declare function createMembershipRecord(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>): Promise<{
    membershipId: number;
    code: string;
}>;
/** Paso D: vincula member y membership en membership_x_member */
export declare function assignMembershipToMember(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, memberId: number, membershipId: number): Promise<void>;
/** Inserta un nuevo usuario basado en datos de inclusión */
export declare function insertUserFromInclusion(tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>, inc: {
    newMemberName: string;
    newMemberLastName: string;
    newMemberDocumentType: string;
    newMemberDocumentId: string;
    newMemberPhone: string;
    newMemberBirthDate: Date;
    newMemberAddress: string;
    newMemberEmail: string;
}, accountID: number): Promise<number>;
export {};
