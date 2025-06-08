import { CoursePricingByDays, CourseTimeSlot, type Academy, type AcademyCourse } from "@/shared/types/Activities"
import { Member } from "@/shared/types/Person"

export type AcademyPageState = {
    selectedAcademy: Academy,
    hasCourseInfo: false
} | {
    selectedAcademy: Academy,
    hasCourseInfo: true,
    selectedCourse: AcademyCourse,
    inscribedMembers: Member[],
    membersToInscribe: Member[]
    isFlexible: false
} | {
    selectedAcademy: Academy,
    hasCourseInfo: true,
    selectedCourse: AcademyCourse,
    inscribedMembers: Member[],
    membersToInscribe: Member[]
    isFlexible: true,
    selectedDays: CourseTimeSlot[]
    selectedPricing: CoursePricingByDays
}