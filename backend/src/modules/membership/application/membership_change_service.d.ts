import type { SendSuspensionRequestDto } from "../dto/SendSuspensionRequestDto";
import type { SendDisaffiliationRequestDto } from "../dto/SendDisaffiliationRequestDto";
import type { ManagerChangeRequestDto } from "../dto/ManagerChangeRequestDTO";
import type { ChangeRequestDetail } from "../dto/ChangeRequestDetail";
import type { MemberChangeRequestInfo } from "../dto/MemberChangeRequestInfo";
/**
 * Permite a un miembro (titular o cónyuge) solicitar la suspensión de su membresía.
 * Inserta un registro en la tabla membershipChangeRequest con:
 * - requestState = PENDING
 * - type         = SUSPENSION
 * - madeByAMember = true
 * - submissionDate = ahora
 * - memberReason  = opcional
 * - changeStartDate, changeEndDate = según dto
 *
 * @param dto   Datos de la solicitud (motivo opcional, fecha inicio, fecha fin opcional)
 * @returns     El registro creado (incluye su id)
 */
export declare const sendSuspensionRequestByMember: (dto: SendSuspensionRequestDto) => Promise<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: Date;
    resolutionDate: Date | null;
    managerNotes: string | null;
    changeStartDate: Date;
    changeEndDate: Date | null;
}>;
/**
 * Envía una solicitud de desafiliación de membresía hecha por un miembro.
 * Inserta un registro en membershipChangeRequest con:
 * - requestState  = PENDING (0)
 * - type          = DISAFFILIATION (1)
 * - madeByAMember = true
 * - memberReason  = opcional
 * - submissionDate = ahora
 * - changeStartDate = dto.changeStartDate
 */
export declare const sendDisaffiliationRequestByMember: (dto: SendDisaffiliationRequestDto) => Promise<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: Date;
    resolutionDate: Date | null;
    managerNotes: string | null;
    changeStartDate: Date;
    changeEndDate: Date | null;
}>;
export declare const getAllChangeRequests: () => Promise<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: Date;
    resolutionDate: Date | null;
    managerNotes: string | null;
    changeStartDate: Date;
    changeEndDate: Date | null;
}[]>;
/**
 * Devuelve todas las Change Requests hechas por miembros (madeByAMember = true)
 * con información útil para el frontend:
 * - Código de la membresía
 * - SubCode y nombre completo del titular
 * - Razón dada por el miembro
 * - Campos del registro de solicitud
 */
export declare const getMemberChangeRequests: () => Promise<MemberChangeRequestInfo[]>;
export declare const getChangeRequestDetailById: (requestId: number) => Promise<ChangeRequestDetail>;
/** Aprueba una solicitud y, si toca, finaliza la membresía */
export declare const approveChangeRequest: (requestId: number, managerNotes?: string) => Promise<{
    requestId: number;
}>;
/** Rechaza una solicitud */
export declare const rejectChangeRequest: (requestId: number, managerNotes?: string) => Promise<{
    requestId: number;
}>;
/**
 * Crea una solicitud de cambio de membresía en estado APPROVED,
 * con submissionDate y resolutionDate a ahora, y madeByAMember = false.
 */
export declare const createAndApproveChangeRequestByManager: (dto: ManagerChangeRequestDto) => Promise<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: Date;
    resolutionDate: Date | null;
    managerNotes: string | null;
    changeStartDate: Date;
    changeEndDate: Date | null;
}>;
