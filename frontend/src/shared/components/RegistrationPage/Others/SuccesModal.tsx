import { Button } from "@/components/ui/button";
import { DialogFooter, DialogHeader } from "@/shared/components/ui/dialog";
import { Dialog, DialogContent, DialogTitle } from "@radix-ui/react-dialog";
import { useNavigate } from "react-router-dom";

export const SuccessModal = ({ showModal, setShowModal }) => {
    const navigate = useNavigate();

    return (
        <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>¡Solicitud enviada!</DialogTitle>
                </DialogHeader>
                <p className="mt-2">Pronto recibirás respuesta al correo indicado.</p>
                <DialogFooter>
                    <Button onClick={() => navigate('/')}>Ok</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
