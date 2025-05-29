import React from "react";
import SuspendMembershipModal from "./SuspendMembershipModal";
import { Socio } from "./SocioSearchModal";

interface Props {
  socio: Socio;
  onClose: () => void;
}

/**
 * CancelModal simplemente reusa SuspendMembershipModal en modo "annul".
 */
export default function CancelModal({ socio, onClose }: Props) {
  // Convertir Socio a Member
  const member = {
    membershipId: Number(socio.codigo),
    fullName:     socio.nombre,
    subCode:      socio.codigo,
  };
  return (
    <SuspendMembershipModal
      member={member}
      action="annul"
      onClose={onClose}
    />
  );
}