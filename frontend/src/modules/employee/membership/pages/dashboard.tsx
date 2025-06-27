  // src/modules/employee/membership/pages/dashboard.tsx
import ApplicationNavSection from "../../shared/components/ApplicationNavSection";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DashboardActions from "../components/DashboardActions";


export default function MembershipDashboardPage() {
  return (
    <div className="flex flex-col items-center px-[34px] py-[57px]">
      {/* Nav principal */}
      <ApplicationNavSection />

      {/* Título */}
      <h1 className="w-full max-w-[1339px] text-5xl font-bold my-8">
        Dashboard de Membresías
      </h1>

      {/* Aquí irían tus métricas */}
      <div className="w-full max-w-[1339px] grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <Card className="bg-transparent border-gray-300">
          <CardHeader>
            <CardTitle>Socios Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">157</p>
            <p className="text-sm">+12%</p>
          </CardContent>
        </Card>
        <Card className="bg-transparent border-gray-300">
          <CardHeader>
            <CardTitle>Solicitudes Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">22</p>
            <p className="text-sm">−8%</p>
          </CardContent>
        </Card>
        {/* … dos más: Miembros en mora, Ingresos Último Mes */}
        <Card className="bg-transparent border-gray-300">
          <CardHeader>
            <CardTitle>Miembros en mora</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">19%</p>
            <p className="text-sm">+6%</p>
          </CardContent>
        </Card>

        <Card className="bg-transparent border-gray-300">
          <CardHeader>
            <CardTitle>Ingresos Último Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">S/ 1970</p>
            <p className="text-sm">+6%</p>
          </CardContent>
        </Card>
      </div>

      <DashboardActions />

      {/* Tablas resumen */}
      <div className="w-full max-w-[1339px] grid grid-cols-2 md:grid-cols-2 gap-6 mb-10">
        <Card className="rounded-2xl background-custom">
          <CardHeader>
            <CardTitle>Solicitudes de Membresía</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Aquí podrías reutilizar un <SummaryTable limit={5} /> */}
          </CardContent>
        </Card>
        <Card className="rounded-2xl background-custom">
          <CardHeader>
            <CardTitle>Top 5 Miembros en Mora</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Otra tabla resumen */}
          </CardContent>
        </Card>
        <Card className="rounded-2xl background-custom">
          <CardHeader>
            <CardTitle>Tendencia de Ingresos y morosidad</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Aquí podrías reutilizar un <SummaryTable limit={5} /> */}
          </CardContent>
        </Card>
        <Card className="rounded-2xl background-custom">
          <CardHeader>
            <CardTitle>Notificaciones Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Aquí podrías reutilizar un <SummaryTable limit={5} /> */}
          </CardContent>
        </Card>
      </div>

      {/* Help & Support */}
      <HelpAndSupportSection />
    </div>
  );
}
