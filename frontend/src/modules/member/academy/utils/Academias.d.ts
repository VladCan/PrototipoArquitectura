export type Academia = {
    id: number,
    name: string,
    sport: string,
    description?: string,
    urlImage?: string,
    isActive: boolean
}

export type CursoAcademia = {
    id: number,
    name: string,
    startDate: string,
    endDate: string,
    capacity: number,
    description?: string,
    allowOutsiders: boolean,
    isActive: boolean
}