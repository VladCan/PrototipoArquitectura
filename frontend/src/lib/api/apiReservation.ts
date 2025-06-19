export async function getSpecialReservationsBySpaceId(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/reservation/getSpecialReservations/${id}`);
    if (!res.ok) {
        throw new Error("server error")
    }
    const data = await res.json();
    return data;
}


export async function deleteReservationById({ id }: { id: number }) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/reservation/${id}`, {
        method: 'DELETE'
    });
    if (!res.ok) {
        throw new Error("server error");
    }
}