import ConfigAdminForm from "../components/ClubConfigForm";
import BackButton from "@/shared/components/BackButton";
import EmployeeNavBar from "@/shared/components/EmployeeNavBar";

export default function ConfigAdmin() {
  return (
    <div className="min-h-screen bg-muted px-4 py-6">
      <div className="max-w-screen-xl mx-auto space-y-6">
        <BackButton />
        <EmployeeNavBar />
        <ConfigAdminForm />
      </div>
    </div>
  );
}
