export interface ClubConfig {
    id?: number;
    name: string;
    address: string | null;
    phone?: string | null;
    email?: string | null;
    slogan?: string;
    logoUrl: string;
    portadaURL: string;
    moratoriumRate: number; // <- CAMBIADO
    maxGuestsNumberPerMonth: number;
    maxMemberReservationHoursPerDayAndSpace: number;
    maxMemberReservationHoursPerDay: number;
    devolutionReservationRate: number; // <- CAMBIADO
    devolutionEventInscriptionRate: number; // <- CAMBIADO
    devolutionAcademyInscriptionRate?: number; // <- CAMBIADO
    openHours: string | null;
  }
  