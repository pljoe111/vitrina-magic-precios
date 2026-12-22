import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Megaphone, X } from "lucide-react";
import { NOTICE_PATH } from "@/lib/contact";
import SignalNoticePopup from "@/components/signal/SignalNoticePopup";

const STORAGE_KEY = "alchem_signal_banner_dismissed_at";
const HIDE_FOR_MS = 24 * 60 * 60 * 1000;

const wasDismissedRecently = () => {
  try {
    const at = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < HIDE_FOR_MS;
  } catch {
    return false;
  }
};

const NoticeBanner = () => {
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    setDismissed(wasDismissedRecently());
  }, []);

  useEffect(() => {
    setPopupOpen(false);
  }, [pathname]);

  // Sits above page overlays, but drops behind any open pop-up (body[data-scroll-locked]).
  // Not on the admin area, and not on the notice page itself.
  if (dismissed || pathname.startsWith("/alchem-admin") || pathname === NOTICE_PATH) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* storage unavailable: hide for this visit only */
    }
    setDismissed(true);
  };

  return (
    <>
      <div role="alert" className="relative z-[60] bg-alert [body[data-scroll-locked]_&]:z-0 text-alert-foreground print:hidden">
        <div className="container mx-auto flex items-center gap-3 px-4 py-2.5 sm:px-6">
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-alert-foreground/30" />
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-alert-foreground text-alert">
            <Megaphone className="h-4 w-4" />
          </span>
        </span>
        <button
          type="button"
          onClick={() => setPopupOpen(true)}
          className="min-w-0 flex-1 text-left text-sm leading-snug"
        >
          <strong className="font-bold">Aviso importante:</strong> tuvimos interrupciones en WhatsApp el 21 de diciembre. Ya está
          restablecido; te recomendamos Signal. <span className="font-bold underline underline-offset-2 sm:hidden">Ver aviso</span>
        </button>
        <button
          type="button"
          onClick={() => setPopupOpen(true)}
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-alert-foreground px-4 py-2 text-xs font-bold text-alert transition-opacity hover:opacity-90 sm:inline-flex"
        >
          Ver aviso
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Cerrar aviso"
          className="shrink-0 rounded-full p-1.5 transition-colors hover:bg-alert-foreground/15"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
    <SignalNoticePopup open={popupOpen} onOpenChange={setPopupOpen} />
    </>
  );
};

export default NoticeBanner;
