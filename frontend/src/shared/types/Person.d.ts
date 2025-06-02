type MemberType = "Titular" | "Cónyuge" | "Hijo/a" | "Padre/Madre" | "Hermano/a" | "Otro";
type DocumentType = "DNI" | "CE" | "PAS";

export type Member = {
    id: number,
    imageUrl?: string,
    name: string,
    lastname: string,
    memberType: MemberType
}


export type Outsider = {
    id: string,
    documentType?: DocumentType,
    documentId?: string,
    name: string,
    lastName: string
}