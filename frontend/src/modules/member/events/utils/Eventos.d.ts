export type Event = {
    id: number,
    name: string,
    date: string,
    startHour: string,
    endHour: string,
    allowOutsiders: boolean,
    description: string,
    spaceUsed: string,
    ticketPriceMember: number,
    ticketPriceGuest: number,
    capacity: number,
    numberOfAssistants: number,
    urlImage?: string
}

type MemberType = "Titular" | "Cónyuge" | "Hijo/a" | "Padre/Madre" | "Hermano/a" | "Otro";

export type Member = {
    id: number,
    imageUrl?: string,
    name: string,
    lastname: string,
    memberType: MemberType
}

type DocumentType = "DNI" | "CE" | "PAS";

export type Outsider = {
    id: string,
    documentType?: DocumentType,
    documentId?: string,
    name: string,
    lastName: string
}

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

export type PaymentMethod = "tarjeta"; // agregar si aparecen más

export type UserLocalStorage = {
    id: number,
    name: string,
    lastName: string
}
