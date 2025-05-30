export type Academy = {
    id: number,
    name: string,
    sport?: string,
    description: string,
    urlImage: string,
    isActive: boolean
}

type CourseType = 'FIXED' | 'FLEXIBLE';

export type AcademyCourse = {
    id: number,
    academyId: number,
    name: string,
    courseType: CourseType
    startDate: string,
    endDate: string,
    capacity: number,
    description: string,
    allowOutsiders: boolean,
    isActive: boolean
}

type DayOfTheWeek = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';

export type CourseTimeSlot = {
    id: number,
    day: DayOfTheWeek,
    startHour: string,
    endHour: string,
    spaceUsed: string
}

export type CoursePricingByDays = {
    id: number,
    number_of_days: number,
    inscriptionPriceMember: number,
    inscriptionPriceGuest: number,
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