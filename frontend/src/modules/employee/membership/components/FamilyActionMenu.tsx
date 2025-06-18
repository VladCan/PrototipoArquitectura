// src/modules/employee/membership/components/FamilyActionMenu.tsx
import React, { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import { toast } from "sonner";
interface Props {
  family: {
    id: number
    memberName: string
    familyName: string
    requestType: string
    relationship: string
    requestDate: string
    status: string
  }
  onResolved?: () => void
}

export default function FamilyActionMenu({ family, onResolved }: Props) {
  const [loading, setLoading] = useState<"approve" | "reject" | null>(null)
  const backendURL = import.meta.env.VITE_API_BASE_URL

  const handleAction = async (action: "approve" | "reject") => {
    setLoading(action)
    try {
      const res = await fetch(`${backendURL}/member-requests/${family.id}/${action}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        if (res.status === 404) {
          toast.error(`Error 404: Revisa BACKEND_URL\n→ api/member-requests/`);
        }

        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || `Error ${res.status}: ${res.statusText}`);
      }

      if (onResolved) {
        onResolved();
      } else {
        window.location.reload();
      }
    } catch (err) {
      console.error("Error al procesar acción:", err);
      toast.error((err as Error).message);
    } finally {
      setLoading(null);
    }

  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => handleAction("approve")}
          disabled={loading === "approve" || family.status !== "Pendiente"}
        >
          {loading === "approve" ? "Aprobando..." : "Aprobar"}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleAction("reject")}
          disabled={loading === "reject" || family.status !== "Pendiente"}
        >
          {loading === "reject" ? "Rechazando..." : "Rechazar"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
