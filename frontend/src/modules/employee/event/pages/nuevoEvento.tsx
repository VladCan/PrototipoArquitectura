import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import EventFormSection from "../components/EventFormSection";
import NavigationSection from "../components/NavigationSection";
import { useNavigate } from 'react-router-dom';
import DashboardEventsSection from "../components/DashboardEventsSection";

export default function NuevoEvento() {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] bg-white">
            <div className="relative w-full max-w-[1343px]">
                <Button
                    onClick={() => navigate(-1)}
                    variant="ghost"
                    className="flex items-center gap-2 p-3 bg-[#e6f1ec] rounded-[10px] text-[#142e38]"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <DashboardEventsSection />
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <NavigationSection />
            </div>
            <div className="relative w-full max-w-[1343px] text-center">
                <h1 className="font-bold text-5xl  leading-[48px]">
                    Nuevo Evento
                </h1>
            </div>
            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px] bg-[#f3f0ea] rounded-2xl overflow-hidden">
                <EventFormSection />
            </main>
            <div className="relative w-full max-w-[1343px] text-center">
                <HelpAndSupportSection />
            </div>
        </div >
    );
}