import { AcademyCourse, ActivityInscription, EventInfo } from "@/shared/types/Activities";
import { createContext, useContext } from "react";

type InscriptionContextType = {
  newInscriptions: ActivityInscription[]
  cancelledInscriptions: ActivityInscription[],
  newInscriptionsTotalCost: number
  type: 'event',
  activity: EventInfo
} | {
  newInscriptions: ActivityInscription[]
  cancelledInscriptions: ActivityInscription[],
  newInscriptionsTotalCost: number
  type: 'course',
  activity: AcademyCourse
}

export const InscriptionContext = createContext<InscriptionContextType | null>(null);

export const useInscriptionContext = () => {
  const context = useContext(InscriptionContext);
  if (!context) throw new Error("useInscriptionContext debe ser usado en un componente hijo");
  return context;
};