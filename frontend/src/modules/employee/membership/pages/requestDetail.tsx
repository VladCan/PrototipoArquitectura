import { useParams } from "react-router-dom";
import MembershipTabs from "../components/Tabs";
import RequestDetailForm from "../components/RequestDetailForm";

export default function RequestDetailPage(){
  const {id}=useParams();
  return(
    <>
      <MembershipTabs/>
      <RequestDetailForm requestId={id!}/>
    </>
  );
}
