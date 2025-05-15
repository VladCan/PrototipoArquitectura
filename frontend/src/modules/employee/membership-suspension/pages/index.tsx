// src/modules/employee/membership/pages/suspender.tsx
import ApplicationNavSection from "../../shared/components/ApplicationNavSection";
import SuspensionTabs from "../components/SuspensionTabs";
import SearchPanel from "../components/SearchPanel";         // tu form de búsqueda
import SuspensionTable from "../components/SuspensionTable"; // tu tabla con ActionsMenu
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";

export default function SuspensionPage() {
  return (
    <div className="flex flex-col items-center px-[34px] py-[57px] bg-white">
      {/* 1) Nav superior */}
      <ApplicationNavSection />

      {/* 2) Pestañas de Operaciones */}
      <SuspensionTabs />

      {/* 3) Título */}
      <h1 className="w-full max-w-[1339px] text-5xl font-bold mt-6">
        Suspender Membresía
      </h1>

      {/* 4) Formulario de búsqueda */}
      <section className="w-full max-w-[1339px] bg-[var(--bg-light-alt)] p-[30px] rounded-2xl mt-6">
        <SearchPanel />
      </section>

      {/* 5) Tabla de solicitudes de suspensión */}
      <section className="w-full max-w-[1339px] mt-6">
        <SuspensionTable />
      </section>

      {/* 6) Ayuda al pie */}
      <div className="w-full max-w-[1339px] text-center mt-6">
        <HelpAndSupportSection />
      </div>
    </div>
  );
}
