import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "../../../../components/ui/separator";
import { Textarea } from "../../../../components/ui/textarea";
import {
    ClipboardList,
    HelpCircle,
    Library,
    PaperclipIcon,
    Settings,
} from "lucide-react";
import React from "react";

export default function CreacionDeEspacios() {
    // Navigation data
    const navOptions = [
        {
            icon: <ClipboardList className="w-6 h-6" />,
            label: "Espacios Deportivos",
            active: true,
        },
        {
            icon: <Library className="w-6 h-6" />,
            label: "Academias Deportivos",
            active: false,
        },
    ];

    // Footer options
    const footerOptions = [
        { icon: <Settings className="w-6 h-6" />, label: "Configuración" },
        { icon: <HelpCircle className="w-6 h-6" />, label: "Soporte / Ayuda" },
    ];

    return (
        <div className="bg-white flex flex-row justify-center w-full">
            <div className="bg-white w-full max-w-[1440px] relative min-h-screen">
                {/* Top Navigation */}
                <div className="flex justify-center mt-[123px]">
                    <Card className="inline-flex items-start gap-[50px] p-2.5 bg-[#f3f0ea] rounded-2xl overflow-hidden shadow-[0px_4px_4px_#00000040] border-none">
                        <CardContent className="p-0 flex gap-[50px]">
                            {navOptions.map((option, index) => (
                                <div key={index} className="inline-flex items-center gap-1.5">
                                    {option.icon}
                                    <div
                                        className={`w-fit font-medium text-sm text-center tracking-[0] leading-[14px] whitespace-nowrap ${option.active ? "text-[#142e38]" : "text-[#318161]"} [font-family:'Poppins-Medium',Helvetica]`}
                                    >
                                        {option.label}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Breadcrumb Navigation */}
                <div className="w-[620px] h-10 mt-[76px] ml-[103px]">
                    <div className="inline-flex items-center gap-2.5 px-0 py-[5px]">
                        <div className="flex w-[200px] items-center gap-2.5 px-0 py-2">
                            <div className="w-fit mt-[-1.00px] [font-family:'Poppins-Medium',Helvetica] font-medium text-[#318161] text-sm text-center tracking-[0] leading-[14px] whitespace-nowrap">
                                Espacios Deportivos
                            </div>
                        </div>

                        <div className="flex w-[200px] items-center gap-2.5 px-0 py-2">
                            <div className="w-fit mt-[-1.00px] [font-family:'Poppins-SemiBold',Helvetica] font-semibold text-[#142e38] text-[13px] text-center tracking-[0] leading-[13px] whitespace-nowrap">
                                Nuevo Espacio
                            </div>
                        </div>
                    </div>
                    <Separator className="w-[118px] h-2.5 ml-[206px]" />
                </div>

                {/* Main Form Card */}
                <Card className="w-[1237px] mx-auto mt-[33px] bg-[#f3f0ea] shadow-[0px_4px_4px_#00000040] border-none">
                    <CardContent className="p-[30px] pb-6">
                        {/* Title */}
                        <div className="text-center mb-8">
                            <h1 className="[font-family:'Poppins-SemiBold',Helvetica] font-semibold text-[#142e38] text-[32px] tracking-[0] leading-8">
                                Nuevo espacio
                            </h1>
                        </div>

                        {/* Form Content */}
                        <div className="flex flex-row gap-12">
                            {/* Left Column - Image */}
                            <div className="flex flex-col items-center">
                                <div className="w-[543px] h-[322px] overflow-hidden rounded-md mb-4">
                                    <img
                                        className="w-full h-full object-cover"
                                        alt="Imagen referencial"
                                        src=""
                                    />
                                </div>
                                <Button className="bg-[#aaaaaa] text-white rounded-lg h-[43px] w-[242px] font-bold text-[13px]">
                                    <PaperclipIcon className="w-4 h-4 mr-2" />
                                    Adjuntar Imagen
                                </Button>
                            </div>

                            {/* Right Column - Form Fields */}
                            <div className="flex-1">
                                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                    {/* Nombre */}
                                    <div>
                                        <label className="block mb-2 [font-family:'Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                                            Nombre:
                                        </label>
                                        <Input
                                            className="bg-white rounded-lg border border-solid border-[#cccccc] p-[9px] text-[#aaaaaa]"
                                            defaultValue="Espacio 1"
                                        />
                                    </div>

                                    {/* Tipo */}
                                    <div>
                                        <label className="block mb-2 [font-family:'Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                                            Tipo
                                        </label>
                                        <Input
                                            className="bg-white rounded-lg border border-solid border-[#cccccc] p-[9px] text-[#aaaaaa]"
                                            defaultValue="12-05-2025"
                                        />
                                    </div>

                                    {/* Capacidad */}
                                    <div>
                                        <label className="block mb-2 [font-family:'Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                                            Capacidad
                                        </label>
                                        <Input
                                            className="bg-white rounded-lg border border-solid border-[#cccccc] p-[9px] text-[#aaaaaa]"
                                            defaultValue="Picina cubierta A"
                                        />
                                    </div>

                                    {/* Sede */}
                                    <div>
                                        <label className="block mb-2 [font-family:'Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                                            Sede
                                        </label>
                                        <Input
                                            className="bg-white rounded-lg border border-solid border-[#cccccc] p-[9px] text-[#aaaaaa]"
                                            defaultValue="2 horas"
                                        />
                                    </div>

                                    {/* Descripcion */}
                                    <div className="col-span-2">
                                        <label className="block mb-2 [font-family:'Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                                            Descripcion
                                        </label>
                                        <Textarea
                                            className="bg-white rounded-lg border border-solid border-[#cccccc] p-[9px] text-[#aaaaaa] w-full h-[331px]"
                                            defaultValue="2 horas"
                                        />
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex justify-between mt-6">
                                    <Button className="bg-[#318161] text-white rounded-lg h-[43px] w-[242px] font-bold text-[13px] border border-solid border-[#cccccc]">
                                        Crear Nueva Espacio
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        className="bg-[#6c886e] text-white rounded-lg h-[43px] w-[124px] font-bold text-[13px]"
                                    >
                                        Cancelar
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer Navigation */}
                <div className="flex justify-center mt-[30px] mb-[30px]">
                    <Card className="inline-flex items-start gap-[50px] p-2.5 bg-[#f3f0ea] rounded-2xl overflow-hidden shadow-[0px_4px_4px_#00000040] border-none">
                        <CardContent className="p-0 flex gap-[50px]">
                            {footerOptions.map((option, index) => (
                                <div key={index} className="flex items-center gap-1.5 h-6">
                                    {option.icon}
                                    <div className="[font-family:'Poppins-Medium',Helvetica] font-medium text-[#318161] text-sm tracking-[0] leading-[14px] whitespace-nowrap ml-[27px] -ml-6">
                                        {option.label}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}