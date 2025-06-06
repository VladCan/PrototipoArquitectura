import { type Academy, type AcademyCourse, type DayOfTheWeek } from "@/shared/types/Activities"
import { Member } from "@/shared/types/Person"

export type AcademyPageState = 
{
    isFlexible: false
    academySelected: Academy,
    courseSelected?: AcademyCourse,
    membershipMembers?: Member[]
} | {
    isFlexible: true,
    academySelected: Academy,
    courseSelected?: AcademyCourse,
    pricingIndex: number
    daysSelected: DayOfTheWeek[],
    membershipMembers?: Member[]
}