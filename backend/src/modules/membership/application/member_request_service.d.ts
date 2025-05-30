export interface CreateNewMemberRequestInput {
    reason: string;
    newMemberDocumentType: string;
    newMemberDocumentId: string;
    newMemberName: string;
    newMemberLastName: string;
    memberTypeName: string;
}
export declare const createNewMemberRequest: (raw: CreateNewMemberRequestInput) => Promise<{
    request: {
        id: number;
        reason: string;
        submissionDate: Date | null;
        requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
        idBillDetail: number | null;
    };
    inclusion: {
        id: number;
        newMemberType: number;
    };
    memberType: {
        id: number;
        name: string;
        description: string;
        inclusionCost: number;
        exclusionCost: number;
        canPayAndRegister: boolean;
        costInMembershipFee: number;
    };
}>;
