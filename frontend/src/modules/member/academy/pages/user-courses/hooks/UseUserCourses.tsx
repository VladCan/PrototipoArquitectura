import { useEffect, useState } from "react";
import useAcademies from "../../academy-list/hooks/UseAcademies";
import { UserCourseInscription } from "../../../utils/Academies";
import { AcademyCourse } from "@/shared/types/Activities";

type UserCourseResponse = {
    course: AcademyCourse,
    selectedDays: number[]
}

export default function useUserCourses() {
    const { academies, loadingAcademies } = useAcademies();
    const [userCourses, setUserCourses] = useState<UserCourseInscription[] | null>(null);
    const [loadingUserCourses, setLoadingUserCourses] = useState(true);

    useEffect(() => {
        const fetchUserCourses = async () => {
            setLoadingUserCourses(true);
            setUserCourses(null);

            if(loadingAcademies || !academies) return;



            const userCoursesResponse: UserCourseResponse[] = Array.from({ length: 20 }).map(() => (
                {
                    course: {
                        id: 1,
                        academyId: 2,
                        name: "El mejor curso del mundo está aquí en Perukistan wasaaaaa",
                        courseType: "FIXED",
                        allowOutsiders: false,
                        registerCount: 10,
                        capacity: 20,
                        startDate: "17/10/2020",
                        endDate: "20/11/2020",
                        isActive: true,
                        description: "fndnifnfonfrfnrifnf rfefnrfnrifnef fdfd fod f eodedoenfrf edipat dkffdknfgod",
                        schedule: [
                            {
                                id: 1,
                                day: "MONDAY",
                                startTime: "17:00h",
                                endTime: "19:00h"
                            },
                            {
                                id: 2,
                                day: "TUESDAY",
                                startTime: "17:00h",
                                endTime: "19:00h"
                            },
                            {
                                id: 3,
                                day: "WEDNESDAY",
                                startTime: "17:00h",
                                endTime: "19:00h"
                            },
                            {
                                id: 4,
                                day: "THURSDAY",
                                startTime: "17:00h",
                                endTime: "19:00h"
                            },
                            {
                                id: 1,
                                day: "SATURDAY",
                                startTime: "17:00h",
                                endTime: "19:00h"
                            }
                        ],
                        pricing: [
                            {
                                id: 1,
                                numberDays: "3",
                                inscriptionPriceMember: "100",
                                inscriptionPriceGuest: "200"
                            }
                        ]
                    },
                    selectedDays: []
                }
            ));


            setTimeout(() => {
                setUserCourses(userCoursesResponse.map(resp => {
                    return {
                        academy: academies.find(a => a.id === resp.course.academyId),
                        course: resp.course,
                        timeSlotsSelected: resp.course.schedule.filter(ts => ts.day !== "WEDNESDAY"),
                    }
                }));
                setLoadingUserCourses(false);
            }, 1000);
        }

        fetchUserCourses();
    }, [academies, loadingAcademies]);

    return { userCourses, loadingUserCourses };
}