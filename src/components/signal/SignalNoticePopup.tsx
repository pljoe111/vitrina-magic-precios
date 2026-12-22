import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import SignalNotice from "./SignalNotice";

type SignalNoticePopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** Opens only when a visitor uses the yellow banner's call to action. */
const SignalNoticePopup = ({ open, onOpenChange }: SignalNoticePopupProps) => {
  const close = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94dvh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto rounded-lg border-2 border-alert p-5 sm:p-8">
        <DialogTitle className="sr-only">Aviso importante: escríbenos por Signal</DialogTitle>
        <DialogDescription className="sr-only">
          Tuvimos interrupciones en WhatsApp el 21 de diciembre y el servicio ya está restablecido. Seguimos recomendando Signal.
        </DialogDescription>
        <SignalNotice />
        <button
          type="button"
          onClick={close}
          className="mt-2 flex h-12 w-full items-center justify-center rounded-full border border-border text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Entendido, continuar al sitio
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default SignalNoticePopup;
