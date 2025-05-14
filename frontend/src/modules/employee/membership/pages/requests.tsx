import MembershipTabs from "../components/Tabs";
import RequestTable from "../components/RequestTable";

export default function RequestsPage(){
  return (
    <>
      <MembershipTabs/>
      <h1 className="text-4xl font-bold my-6">Solicitudes de Membresía</h1>
      <section className="bg-[#f3f0ea] p-6 rounded-2xl">
        <RequestTable/>
      </section>
    </>
  );
}
