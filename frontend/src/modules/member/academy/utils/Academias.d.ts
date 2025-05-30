export type Academy = {
    id: number,
    name: string,
    sport?: string,
    description?: string,
    urlImage: string,
    isActive: boolean
}

export type AcademyCourse = {
    id: number,
    name: string,
    startDate: string,
    endDate: string,
    capacity: number,
    description?: string,
    allowOutsiders: boolean,
    isActive: boolean
}

export type AcademyPageState = 
{
    hasInscriptionInfo: false,
    academySelected: Academy
} | {
    hasInscriptionInfo: true,
    academySelected: Academy
}