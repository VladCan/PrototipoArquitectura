import { type Event } from "@/shared/types/Activities";

export type EventPagesState = 
{
    hasInscriptionInfo: false,
    stateEvent: Event,
}
| {
    hasInscriptionInfo: true,
    stateEvent: Event,
    stateMembers: Member[],
    stateOutsiders: Outsider[]
}
