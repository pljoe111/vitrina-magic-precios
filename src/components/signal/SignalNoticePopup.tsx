import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import SignalNotice from "./SignalNotice";
import { NOTICE_PATH, TUTORIAL_PATH } from "@/lib/contact";

const STORAGE_KEY = "alchem_signal_popup_seen";

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const isExcluded = (pathname: string) =>
  pathname.startsWith("/alchem-admin") || pathname === NOTICE_PATH || pathname === TUTORIAL_PATH;

/** Opens the notice automatically once per visit, on every public page. */
const SignalNoticePopup = () => {
  const { pathname } = useLocation();
  const openedOn = useRef<string | null>(null);
  const [open, setOpen] = useState(false);

  const close = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable: closed for this page only */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (open) {
      // Following a link inside the notice (e.g. the tutorial) counts as closing it.
      if (openedOn.current !== pathname) close();
      return;
    }
    if (!alreadySeen() && !isExcluded(pathname)) {
      openedOn.current = pathname;
      setOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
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
