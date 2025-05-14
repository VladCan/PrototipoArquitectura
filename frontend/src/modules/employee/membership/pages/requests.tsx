import MembershipTabs from "../components/Tabs";
import RequestTable from "../components/RequestTable";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import ApplicationNavSection from "../components/ApplicationNavSection";

export default function RequestsPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] bg-white">
      
      {/* Navegación principal */}
      <ApplicationNavSection />

      {/* Pestañas internas: Solicitudes / Gestión de Familiares */}
      <div className="w-full max-w-[1343px] flex items-center px-[34px]">
        <MembershipTabs />
      </div>

      {/* Título + Tabla */}
      <div className="w-full max-w-[1339px] px-[34px] mt-6">
        <h1 className="text-4xl font-bold mb-6">Solicitudes de Membresía</h1>
        <section className="bg-[var(--bg-light-alt)] p-[30px] rounded-2xl">
          <RequestTable />
        </section>
      </div>

      {/* Help & Support al final */}
      <div className="w-full max-w-[1343px] text-center mt-6">
        <HelpAndSupportSection />
      </div>

    </div>
  );
}

