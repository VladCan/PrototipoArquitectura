export declare const getUsersByCommonMemberships: (memberId: number) => Promise<{
    id: number;
    name: string;
    lastname: string;
    memberType: string;
}[]>;
