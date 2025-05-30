import { SpaceDayTimeSlotForMember } from '../../modules/member/reservation/pages/NuevaReserva'

export async function getTimeSlotById(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/spaceDayTimeSlotForMember/${id}`);
    const data = await res.json();
    return data as SpaceDayTimeSlotForMember[];
}
