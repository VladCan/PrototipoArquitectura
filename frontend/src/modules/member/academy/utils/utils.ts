export function dayMap(day: string) {
    switch(day) {
        case 'MONDAY': return 'Lunes';
        case 'TUESDAY': return 'Martes';
        case 'WEDNESDAY': return 'Miércoles';
        case 'THURSDAY': return 'Jueves';
        case 'FRIDAY': return 'Viernes';
        case 'SATURDAY': return 'Sábado';
        case 'SUNDAY': return 'Domingo';
    }
    return '';
};