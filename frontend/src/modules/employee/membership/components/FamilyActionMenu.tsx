// src/modules/employee/membership/components/FamilyActionMenu.tsx
import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import { useState } from "react"
import RequestDetailModal from "./RequestDetailModal"
// import   Request   from "./RequestDetailModal"

export type FamilyRequest = {
  id: number
  memberName: string
  familyName: string
  requestType: string
  relationship: string
  requestDate: string
  status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada"
}

interface Props {
  family: FamilyRequest
}

export default function FamilyActionMenu({ family }: Props) {
  const [open, setOpen] = useState(false)

  // Mapea tu FamilyRequest al tipo que usa el modal
  const req = {
    id: family.id,
    // fullName: family.familyName,
    // createdAt: family.requestDate,
    // refs: family.relationship,
    // status: family.status,
    // si quieres, añade más campos aquí
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6"
        onClick={() => setOpen(true)}
      >
        <MoreVertical className="h-4 w-4" />
      </Button>

      <RequestDetailModal
        // open={open}
        requestId={String(req.id)}
        // onAccept={() => {
        //   console.log("Aprobar familiar", family.id)
        //   setOpen(false)
        // }}
        // onReject={() => {
        //   console.log("Rechazar familiar", family.id)
        //   setOpen(false)
        // }}
        // onClose={() => setOpen(false)}
      />
    </>
  )
}
