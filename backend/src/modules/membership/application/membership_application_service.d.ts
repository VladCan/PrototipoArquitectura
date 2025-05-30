import type { CreateMembershipApplicationDto } from "../dto/CreateMembershipApplicationDto";
export declare const createMembershipApplication: (dto: CreateMembershipApplicationDto & {
    accountID: number;
}) => Promise<{
    id: number;
    idPosiblyPartner: number | null;
    applicantJobInfo: string;
    accountID: number;
    idRecommendationMember1: number;
    idRecommendationMember2: number;
}>;
export type MembershipRequestSummary = {
    id: number;
    applicantName: string;
    applicantLastName: string;
    submissionDate: Date | null;
    requestState: string | null;
    validRecommendations: number;
};
/**
 * Devuelve un resumen de las solicitudes de membresía, con:
 * - nombre y apellido del solicitante (de memberInclusionRequest)
 * - fecha de envío y estado (de memberRequest)
 * - cuántas de las dos recomendaciones tienen memberId no nulo
 * Ordenado por fecha de envío descendente.
 */
export declare const getMembershipApplications: () => Promise<MembershipRequestSummary[]>;
export type RecommendationSummary = {
    subCodeInserted: string;
    namesAndLastNamesInserted: string;
};
export type PersonInfo = {
    documentType: string | null;
    documentId: string | null;
    fullName: string;
    birthDate: Date | null;
};
export type ContactInfo = {
    email: string | null;
    phone: string | null;
    address: string | null;
};
export type DetailedMembershipApplication = {
    applicationId: number;
    requestDate: Date | null;
    applicant: PersonInfo;
    contact: ContactInfo;
    jobInfo: string;
    recommendations: RecommendationSummary[];
    partner?: {
        info: PersonInfo;
        contact: ContactInfo;
    };
};
export declare const getDetailedMembershipApplicationById: (id: number) => Promise<DetailedMembershipApplication>;
/**
 * Aprueba una MembershipApplication:
 * - Actualiza estado de member_request (padre y partner si existe)
 * - Inserta usuario(s) basados en inclusionRequest
 * - Crea member(s) para esos usuarios
 */
export declare const approveMembershipApplication: (applicationId: number) => Promise<{
    applicationId: number;
    membershipId: number;
}>;
/**
 * Rechaza una MembershipApplication:
 * - Marca la solicitud principal y, si existe, la del cónyuge, como REJECTED
 */
export declare const rejectMembershipApplication: (applicationId: number) => Promise<{
    applicationId: number;
}>;
/**
 * Verifica si el usuario con accountID tiene alguna solicitud de membresía
 * con al menos una inclusión NO rechazada.
 *
 * - Si no hay aplicaciones, devuelve false.
 * - Para cada aplicación existente, toma sus `id` y `idPosiblyPartner`,
 *   y comprueba en memberRequest si alguno está EN PENDING o APPROVED.
 * - Si encuentra al menos uno en estado distinto de REJECTED, devuelve true.
 * - Si todos están REJECTED, devuelve false.
 */
export declare const hasExistingMembershipApplication: (accountID: number) => Promise<boolean>;
