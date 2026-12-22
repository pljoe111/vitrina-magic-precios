import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Lock, Mail, Megaphone, ShieldCheck } from "lucide-react";
import signalLogo from "@/assets/signal/signal-logo.svg.asset.json";
import signalQr from "@/assets/signal/signal-qr-alchem.png.asset.json";
import WhatsAppIcon from "@/components/signal/WhatsAppIcon";
import whatsappQr from "@/assets/signal/whatsapp-backup-qr.png.asset.json";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import CopyField from "./CopyField";
import {
  SIGNAL_LINK,
  SIGNAL_PHONE_DISPLAY,
  SIGNAL_PHONE_RAW,
  SIGNAL_USERNAME,
  SUPPORT_EMAIL,
  TUTORIAL_PATH,
  WHATSAPP_BACKUP_DISPLAY,
  WHATSAPP_BACKUP_LINK,
  WHATSAPP_BACKUP_RAW,
} from "@/lib/contact";

/**
 * The notice itself, without page chrome, so it can be shown on its own page
 * and later inside a pop-up.
 */
type SignalNoticeProps = {
  showBackupWhatsApp?: boolean;
};

const SignalNotice = ({ showBackupWhatsApp = false }: SignalNoticeProps) => {
  return (
    <div className="space-y-6">
      <header className="space-y-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-alert px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-alert-foreground">
          <Megaphone className="h-4 w-4" />
          Aviso importante
        </span>
        <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Una disculpa por las interrupciones en WhatsApp del 21 de diciembre
        </h1>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
          El 21 de diciembre tuvimos interrupciones en nuestro WhatsApp Business. Ya recuperamos nuestro número y el
          servicio está restablecido. Lamentamos sinceramente las molestias y los mensajes que hayan quedado sin respuesta.
          Si nos escribiste ese día y no recibiste respuesta, por favor vuelve a contactarnos.
          Seguimos invitándote a cambiarte a <strong className="text-foreground">Signal</strong>, nuestro canal recomendado
          para cuidar tu seguridad y tu privacidad. Escríbenos por ahí para continuar la conversación.
        </p>
      </header>

      <section className="overflow-hidden rounded-lg border border-signal/30 bg-card shadow-card">
        <div className="flex items-center gap-3 bg-signal px-5 py-4 text-signal-foreground">
          <img src={signalLogo.url} alt="Signal" className="h-10 w-10 rounded-lg" />
          <div>
            <p className="text-lg font-bold leading-tight">Escríbenos por Signal</p>
            <p className="text-sm opacity-90">Nuestro canal recomendado para seguir en contacto</p>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-3">
            <CopyField label="Usuario" value={`@${SIGNAL_USERNAME}`} copyValue={SIGNAL_USERNAME} />
            <CopyField label="Número" value={SIGNAL_PHONE_DISPLAY} copyValue={SIGNAL_PHONE_RAW} />
            <a
              href={SIGNAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-signal px-6 text-base font-bold text-signal-foreground transition-opacity hover:opacity-90"
            >
              Abrir chat en Signal
              <ArrowRight className="h-5 w-5" />
            </a>
            <Link
              to={TUTORIAL_PATH}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-signal/40 px-6 text-sm font-semibold text-signal transition-colors hover:bg-signal/5"
            >
              ¿No tienes Signal? Ver cómo instalarlo
            </Link>
          </div>

          <figure className="mx-auto w-44 text-center sm:w-48">
            <img
              src={signalQr.url}
              alt={`Código QR para escribir a ${SIGNAL_USERNAME} en Signal`}
              className="w-full rounded-lg"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Escanea el código con tu teléfono
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <Lock className="h-5 w-5 text-primary" />
          <p className="mt-2 text-sm font-semibold text-foreground">Conversaciones privadas</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Los mensajes van cifrados de extremo a extremo: solo tú y nosotros podemos leerlos.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <p className="mt-2 text-sm font-semibold text-foreground">Sin anuncios ni rastreo</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Signal es gratuita, de una organización sin fines de lucro, y no usa tus datos con fines comerciales.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Mail className="h-4 w-4 text-primary" />
          También por correo electrónico
        </p>
        <CopyField label="Correo" value={SUPPORT_EMAIL} />
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="flex h-12 w-full items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Enviar correo
        </a>
      </section>

      {showBackupWhatsApp && (
        <Collapsible className="rounded-lg border border-border bg-card">
        <CollapsibleTrigger className="group flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
          <span className="flex items-center gap-2">
            <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />
            ¿No puedes usar Signal? Ver WhatsApp de respaldo
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-4 border-t border-border p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Este es un número temporal de respaldo. Te recomendamos Signal: es donde respondemos primero y
              donde tus conversaciones quedan mejor protegidas.
            </p>
            <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="space-y-3">
                <CopyField label="WhatsApp de respaldo" value={WHATSAPP_BACKUP_DISPLAY} copyValue={WHATSAPP_BACKUP_RAW} />
                <a
                  href={WHATSAPP_BACKUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                  Abrir WhatsApp de respaldo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <figure className="mx-auto w-36 text-center">
                <img
                  src={whatsappQr.url}
                  alt="Código QR del WhatsApp de respaldo de Alchem"
                  className="w-full rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">Alchem-respaldo</figcaption>
              </figure>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
      )}

      <section className="rounded-lg border border-alert/50 bg-alert/10 p-4 text-sm leading-relaxed text-foreground">
        Cualquier otro número oficial de Alchem se anunciará en esta página conforme quede habilitado.{" "}
        <strong>Por seguridad, usa únicamente los medios de contacto publicados aquí.</strong>
      </section>

      <p className="text-center text-base font-medium text-foreground">
        Gracias por tu comprensión y por tu confianza.
      </p>
    </div>
  );
};

export default SignalNotice;
