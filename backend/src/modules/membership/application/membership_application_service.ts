// application/membership_application_service.ts
import { db } from "../../../db";
import { eq, like } from "drizzle-orm";

import {
  memberRequest,
} from "../../../db/schema/MemberRequest";
import {
  memberInclusionRequest,
} from "../../../db/schema/MemberInclusionRequest";
import {
  recomendationMember,
} from "../../../db/schema/RecommendationMember";
import {
  membershipApplication,
} from "../../../db/schema/MembershipApplication";

import type {
  CreateMembershipApplicationDto,
} from "../dto/CreateMembershipApplicationDto";

export const createMembershipApplication = async (
  dto: CreateMembershipApplicationDto
) => {
  return await db.transaction(async (tx) => {
    // 1) Insert MemberRequest
    const [reqId] = await tx
      .insert(memberRequest)
      .values({
        reason: dto.reason,
        submissionDate: dto.submissionDate,
        requestState: dto.requestState,
      })
      .$returningId();
    if (!reqId) throw new Error("No se creó MemberRequest");

    // 2) Insert Inclusion principal
    await tx.insert(memberInclusionRequest).values({
      id:reqId.id,
      ...dto.inclusion,
    });

    // 2b) Inclusion partner si existe
    let partnerReqId: number | null = null;
    if (dto.partnerInclusion) {
      // creamos un nuevo MemberRequest para el partner
      const [pReqId] = await tx
        .insert(memberRequest)
        .values({
          reason: dto.reason + " (partner)",
          submissionDate: dto.submissionDate,
          requestState: dto.requestState,
        })
        .$returningId();
      if (!pReqId) throw new Error("No se creó MemberRequest partner");

      await tx.insert(memberInclusionRequest).values({
        id:                 pReqId.id,
        ...dto.partnerInclusion,
      });
      partnerReqId = pReqId.id;
    }

    // 3) Insert Recommendations
    const [rec1Id] = await tx
      .insert(recomendationMember)
      .values({
        memberId:           null, // aún no existe Member.id
        memberIdInserted:   dto.recommendation1.memberIdInserted,
        namesAndLastNamesInserted: dto.recommendation1.namesAndLastNamesInserted,
      })
      .$returningId();
    if (!rec1Id) throw new Error("No se creó Recommendation 1");

    const [rec2Id] = await tx
      .insert(recomendationMember)
      .values({
        memberId:           null,
        memberIdInserted:   dto.recommendation2.memberIdInserted,
        namesAndLastNamesInserted: dto.recommendation2.namesAndLastNamesInserted,
      })
      .$returningId();
    if (!rec2Id) throw new Error("No se creó Recommendation 2");

    // 4) Insert MembershipApplication
    await tx.insert(membershipApplication).values({
      id:reqId.id,
      idPosiblyPartner:     partnerReqId ?? undefined,
      applicantJobInfo:     dto.applicantJobInfo,
      accountID:            dto.accountID,
      idRecommendationMember1: rec1Id.id,
      idRecommendationMember2: rec2Id.id,
    });

    // 5) Opcional: Recuperar y retornar el objeto completo
    const [app] = await tx
      .select()
      .from(membershipApplication)
      .where(eq(membershipApplication.id, reqId.id));

    return app;
  });
};
