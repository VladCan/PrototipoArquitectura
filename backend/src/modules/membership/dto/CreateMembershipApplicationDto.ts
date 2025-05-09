import { z } from "zod";
import { documentType } from "../../../shared/enums/DocumentType";
import { requestState } from "../../../shared/enums/RequestState";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const RecommendationSchema = z.object({
  memberIdInserted:      z.string().max(50),
  namesAndLastNamesInserted: z.string().max(255),
});

export type RecommendationDto = z.infer<typeof RecommendationSchema>;

export const InclusionSchema = z.object({
  newMemberDocumentType: z.enum(documentType),
  newMemberDocumentId:   z.string().min(1).max(50),
  newMemberName:         z.string().min(1).max(50),
  newMemberLastName:     z.string().min(1).max(50),
  newMemberType:         z.number().int(),
  newMemberAddress:      z.string().min(1).max(255),
  newMemberEmail:        z.string().email().regex(emailRegex),
  newMemberPhone:        z.string().min(1).max(50),
  newMemberBirthDate:    z.coerce.date(),
});

export type InclusionDto = z.infer<typeof InclusionSchema>;

export const createMembershipApplicationSchema = z.object({
  // 1) MemberRequest
  reason:          z.string().min(1).max(50),
  submissionDate:  z.coerce.date().optional(),
  requestState:    z.enum(requestState).optional(),

  // 2) Inclusion del solicitante
  inclusion:       InclusionSchema,

  // 2b) Inclusion opcional del partner
  partnerInclusion: InclusionSchema.optional(),

  // 3) Dos recomendaciones
  recommendation1: RecommendationSchema,
  recommendation2: RecommendationSchema,

  // 4) Datos finales de la aplicación
  applicantJobInfo: z.string().min(1).max(250),
  accountID:        z.number().int(),  // FK a Auth.id
});

export type CreateMembershipApplicationDto =
  z.infer<typeof createMembershipApplicationSchema>;
