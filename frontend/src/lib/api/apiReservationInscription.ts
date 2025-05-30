import { hc } from 'hono/client'
import { ApiReservationInscription } from '../../../../shared-types/src'

const client = hc <ApiReservationInscription>('/')
export const apiReservationInscription = client.api
console.log("apiReservationInscription", apiReservationInscription)
export async function deleteReservation ( {id} :  { id : number }) {
    const res = await apiReservationInscription.reservationInscription[':id'].$delete( {
        param: {id: id.toString()}
    });
    if (!res.ok) {
        throw new Error ("server Error")
    }
}