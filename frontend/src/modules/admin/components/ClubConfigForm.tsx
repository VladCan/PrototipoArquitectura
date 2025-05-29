import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useClubConfig } from "../hooks/useClubConfig";

export default function ConfigAdminForm() {
  const {
    register,
    handleSubmit,
    saveConfig,
    logoFile,
    setLogoFile,
    coverFile,
    setCoverFile,
    watch,
  } = useClubConfig();

  // Previews para logo y portada (portadaURL)
  const logoPreview = logoFile
  ? URL.createObjectURL(logoFile)
  : watch("logoUrl") ?? null;

const coverPreview = coverFile
  ? URL.createObjectURL(coverFile)
  : watch("portadaURL") ?? null;

  const onSubmit = handleSubmit(saveConfig);

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-xl shadow p-8 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <h2 className="text-2xl font-bold col-span-full mb-6">Configuración General del Club</h2>

      <div>
        <Label htmlFor="name">Nombre oficial</Label>
        <Input id="name" {...register("name", { required: true })} />
      </div>

      <div>
        <Label htmlFor="address">Dirección</Label>
        <Input id="address" {...register("address")} />
      </div>

      <div>
        <Label htmlFor="phone">Teléfono</Label>
        <Input id="phone" {...register("phone")} />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" {...register("email")} />
      </div>

      <div>
        <Label htmlFor="slogan">Eslogan</Label>
        <Input id="slogan" {...register("slogan")} />
      </div>

      <div>
        <Label htmlFor="moratoriumRate">Tasa de moratoria (%)</Label>
        <Input
          type="number" 
          id="moratoriumRate"
          {...register("moratoriumRate", { valueAsNumber: true })} />
      </div>

      <div>
        <Label htmlFor="maxGuestsNumberPerMonth">Máximo invitados por mes</Label>
        <Input
          type="number"
          id="maxGuestsNumberPerMonth"
          {...register("maxGuestsNumberPerMonth", { valueAsNumber: true })}
        />
      </div>

      <div>
        <Label htmlFor="maxMemberReservationHoursPerDayAndSpace">
          Máximo horas reserva por día y espacio
        </Label>
        <Input
          type="number"
          id="maxMemberReservationHoursPerDayAndSpace"
          {...register("maxMemberReservationHoursPerDayAndSpace", { valueAsNumber: true })}
        />
      </div>

      <div>
        <Label htmlFor="maxMemberReservationHoursPerDay">Máximo horas reserva por día</Label>
        <Input
          type="number"
          id="maxMemberReservationHoursPerDay"
          {...register("maxMemberReservationHoursPerDay", { valueAsNumber: true })}
        />
      </div>

      <div>
        <Label htmlFor="devolutionReservationRate">Tasa devolución reserva (%)</Label>
        <Input 
          id="devolutionReservationRate"
          type="number"
          {...register("devolutionReservationRate", { valueAsNumber: true })} />
      </div>

      <div>
        <Label htmlFor="devolutionEventInscriptionRate">Tasa devolución inscripción evento (%)</Label>
        <Input 
          id="devolutionEventInscriptionRate" 
          type="number"
          {...register("devolutionEventInscriptionRate", { valueAsNumber: true })} />
      </div>

      <div>
        <Label htmlFor="devolutionAcademyInscriptionRate">
          Tasa devolución inscripción academia (%)
        </Label>
        <Input 
          id="devolutionAcademyInscriptionRate"
          type="number"
          {...register("devolutionAcademyInscriptionRate", { valueAsNumber: true })} />
      </div>

      <div>
        <Label htmlFor="openHours">Horario de atención</Label>
        <Input id="openHours" {...register("openHours")} />
      </div>

      {/* Upload logo */}
      <div className="col-span-full flex gap-6 items-center">
        <div className="flex-1">
          <Label htmlFor="logoFile">Logo del club</Label>
          <Input
            type="file"
            id="logoFile"
            accept="image/*"
            onChange={(e) => e.target.files && setLogoFile(e.target.files[0])}
          />
        </div>
        {logoPreview && (
          <img
            src={logoPreview}
            alt="Vista previa del logo"
            className="w-24 h-24 object-contain rounded border"
          />
        )}
      </div>

      {/* Upload portada */}
      <div className="col-span-full flex gap-6 items-center">
        <div className="flex-1">
          <Label htmlFor="coverFile">Imagen de portada</Label>
          <Input
            type="file"
            id="coverFile"
            accept="image/*"
            onChange={(e) => e.target.files && setCoverFile(e.target.files[0])}
          />
        </div>
        {coverPreview && (
        <img
          src={coverPreview}
          alt="Vista previa de la portada"
          className="w-48 h-24 object-cover rounded border"
        />
      )}
      </div>

      <div className="col-span-full">
        <Button type="submit" className="w-full">
          Guardar configuración
        </Button>
      </div>
    </form>
  );
}
