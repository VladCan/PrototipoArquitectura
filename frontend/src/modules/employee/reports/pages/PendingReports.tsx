// src/modules/employee/report/pages/PendingReports.tsx
import ApplicationNavSection from "../../shared/components/ApplicationNavSection";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PendingFeesTable from "../components/PendingFeesTable";

export default function PendingReports() {
  return (
    <div className="flex flex-col items-center px-[34px] py-[57px] bg-white">
      {/* Nav principal */}
      <ApplicationNavSection />

        {/* tabla */}
      <PendingFeesTable />

      {/* Help & Support */}
      <HelpAndSupportSection />
    </div>
  );
}