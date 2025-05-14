import MembershipTabs from "../components/Tabs";
import Fami from "../components/FamiliesTable";

export default function FamiliesPage(){
  return(
    <>
      <MembershipTabs/>
      <h1 className="text-4xl font-bold my-6">Gestión de familiares</h1>
      <section className="bg-[#f3f0ea] p-6 rounded-2xl">
        <FamiliesTable/>
      </section>
    </>
  );
}
