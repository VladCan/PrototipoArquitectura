import { EventInfo } from "@/shared/types/Activities";
import { Member } from "@/shared/types/Person";

export async function processCancellations(event: EventInfo, cancelledInscriptions: Member[]) {
    console.log(event);
    console.log(cancelledInscriptions);
}

export async function processNewInscriptions(event: EventInfo, newInscriptions: Member[], newInscriptionsTotalCost: number, userId: number, inscriptionDescription: string) {
    console.log(event);
    console.log(newInscriptions);
    console.log(newInscriptionsTotalCost);
    console.log(userId);
    console.log(inscriptionDescription);
}