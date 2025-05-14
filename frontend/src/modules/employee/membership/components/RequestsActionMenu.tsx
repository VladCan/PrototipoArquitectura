import { DropdownMenu, DropdownMenuContent, DropdownMenuItem,
         DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Check, X } from "lucide-react";
import { useState } from "react";
import ApproveModal from "./ApproveModal";
import RejectModal from "./RejectModal";

export default function RequestsActionMenu({request}:{request:{id:number,fullName:string}}){
  const [approve,setApprove]=useState(false);
  const [reject,setReject]=useState(false);

  return(
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <MoreVertical className="h-4 w-4"/>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={()=>alert("Ver detalle")}>Ver detalle</DropdownMenuItem>
          <DropdownMenuItem onClick={()=>setApprove(true)} className="text-green-700">
            <Check className="mr-2 h-4 w-4"/> Aprobar
          </DropdownMenuItem>
          <DropdownMenuItem onClick={()=>setReject(true)} className="text-red-700">
            <X className="mr-2 h-4 w-4"/> Rechazar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {approve && <ApproveModal name={request.fullName} onClose={()=>setApprove(false)}/> }
      {reject  && <RejectModal  name={request.fullName} onClose={()=>setReject(false)} />}
    </>
  );
}
