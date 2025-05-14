import SearchPanel from "../components/SearchPanel";
import SuspensionTable from "../components/SuspensionTable";

export default function SuspensionIndex(){
  return(
    <>
      <h1 className="text-4xl font-bold my-6">Suspender Membresía</h1>
      <SearchPanel/>
      <h2 className="text-2xl font-bold mt-10 mb-4">Solicitudes de Suspensión de Membresía</h2>
      <section className="bg-[#f3f0ea] p-6 rounded-2xl">
        <SuspensionTable/>
      </section>
    </>
  );
}
