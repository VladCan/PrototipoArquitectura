import { type Academy, type AcademyCourse, type DayOfTheWeek } from "@/shared/types/Activities"

export type AcademyPageState = 
{
   academySelected: Academy,
   courseSelected?: AcademyCourse,
   isFlexible: false
} | {
    academySelected: Academy,
    courseSelected?: AcademyCourse,
    isFlexible: true,
    pricingIndex: number
    daysSelected: DayOfTheWeek[]
}