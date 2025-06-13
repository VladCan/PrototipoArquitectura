import { type Event } from "@/shared/types/Activities";
import { Member } from "@/shared/types/Person";

export type EventPagesState = {
    stateEvent: Event,
    membershipMembers?: Member[]
}
