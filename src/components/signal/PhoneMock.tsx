import { Bell, Check, Download, Lock, Search, Send, Users } from "lucide-react";
import signalLogo from "@/assets/signal/signal-logo.svg.asset.json";
import { SIGNAL_USERNAME } from "@/lib/contact";

export type Platform = "android" | "ios";
export type StepScreen = "store" | "install" | "permissions" | "phone" | "pin" | "chat";

interface PhoneMockProps {
  platform: Platform;
  screen: StepScreen;
}

const Bar = ({ className = "" }: { className?: string }) => (
  <span className={`block h-2 rounded-full bg-muted ${className}`} />
);

const SignalIcon = ({ className = "h-12 w-12" }: { className?: string }) => (
  <img src={signalLogo.url} alt="" className={`${className} rounded-xl`} />
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="flex h-7 w-full items-center justify-center gap-1 rounded-full bg-signal text-[10px] font-bold text-signal-foreground">
    {children}
  </span>
);

const Screen = ({ platform, screen }: PhoneMockProps) => {
  const store = platform === "android" ? "Google Play" : "App Store";

  switch (screen) {
    case "store":
      return (
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-foreground">{store}</p>
          <div className="flex items-center gap-1.5 rounded-full border border-signal bg-background px-2.5 py-1.5">
            <Search className="h-3 w-3 text-signal" />
            <span className="text-[10px] font-semibold text-foreground">Signal</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-signal/10 p-2">
            <SignalIcon className="h-8 w-8" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="truncate text-[9px] font-bold text-foreground">Signal – Mensajería privada</p>
              <Bar className="w-2/3" />
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 opacity-50">
            <span className="h-8 w-8 rounded-xl bg-muted" />
            <div className="flex-1 space-y-1">
              <Bar className="w-3/4" />
              <Bar className="w-1/2" />
            </div>
          </div>
        </div>
      );
    case "install":
      return (
        <div className="space-y-3 text-center">
          <SignalIcon className="mx-auto h-14 w-14" />
          <div>
            <p className="text-[10px] font-bold text-foreground">Signal – Mensajería privada</p>
            <p className="text-[9px] text-muted-foreground">Signal Foundation</p>
          </div>
          <Pill>
            <Download className="h-3 w-3" />
            {platform === "android" ? "Instalar" : "Obtener"}
          </Pill>
          <div className="space-y-1.5 pt-1">
            <Bar className="w-full" />
            <Bar className="mx-auto w-4/5" />
          </div>
        </div>
      );
    case "permissions":
      return (
        <div className="space-y-3">
          <SignalIcon className="mx-auto h-10 w-10" />
          <p className="text-center text-[10px] font-bold text-foreground">Permisos</p>
          <div className="flex items-center gap-2 rounded-lg border border-border p-2">
            <Bell className="h-3.5 w-3.5 text-signal" />
            <span className="flex-1 text-[9px] font-semibold text-foreground">Notificaciones</span>
            <Check className="h-3 w-3 text-primary" />
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border p-2">
            <Users className="h-3.5 w-3.5 text-signal" />
            <span className="flex-1 text-[9px] font-semibold text-foreground">Contactos</span>
            <span className="text-[8px] text-muted-foreground">Opcional</span>
          </div>
          <Pill>Continuar</Pill>
        </div>
      );
    case "phone":
      return (
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-foreground">Tu número de teléfono</p>
          <div className="flex gap-1.5">
            <span className="rounded-md border border-border px-1.5 py-1.5 text-[9px] font-semibold text-foreground">+52</span>
            <span className="flex-1 rounded-md border border-signal px-2 py-1.5 text-[9px] font-semibold text-foreground">
              81 •••• ••••
            </span>
          </div>
          <p className="text-[9px] text-muted-foreground">Código que llega por SMS</p>
          <div className="flex justify-between">
            {["4", "8", "2", "", "", ""].map((d, i) => (
              <span
                key={i}
                className="flex h-7 w-5 items-center justify-center rounded-md border border-border text-[10px] font-bold text-foreground"
              >
                {d}
              </span>
            ))}
          </div>
          <Pill>Siguiente</Pill>
        </div>
      );
    case "pin":
      return (
        <div className="space-y-3">
          <Lock className="mx-auto h-6 w-6 text-signal" />
          <p className="text-center text-[10px] font-bold text-foreground">Crea tu PIN</p>
          <div className="flex justify-center gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-2.5 w-2.5 rounded-full bg-foreground" />
            ))}
          </div>
          <div className="space-y-1 pt-1">
            <p className="text-[9px] text-muted-foreground">Nombre de perfil</p>
            <span className="block rounded-md border border-border px-2 py-1.5 text-[9px] font-semibold text-foreground">
              Tu nombre
            </span>
          </div>
          <Pill>Guardar</Pill>
        </div>
      );
    case "chat":
      return (
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b border-border pb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              A
            </span>
            <div>
              <p className="text-[10px] font-bold leading-tight text-foreground">Alchem</p>
              <p className="text-[8px] text-muted-foreground">@{SIGNAL_USERNAME}</p>
            </div>
          </div>
          <div className="flex-1 space-y-2 py-3">
            <span className="ml-auto block w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-signal px-2.5 py-1.5 text-[9px] text-signal-foreground">
              Hola, vengo del sitio web
            </span>
            <span className="block w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-2.5 py-1.5 text-[9px] text-foreground">
              ¡Hola! ¿En qué te ayudamos?
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5">
            <span className="flex-1 text-[9px] text-muted-foreground">Mensaje</span>
            <Send className="h-3 w-3 text-signal" />
          </div>
        </div>
      );
  }
};

/** Simplified drawing of a phone screen; an illustration, not a real capture of the app. */
const PhoneMock = ({ platform, screen }: PhoneMockProps) => (
  <div
    aria-hidden="true"
    className="mx-auto w-40 shrink-0 rounded-[1.75rem] border-[5px] border-foreground bg-background p-1 shadow-card"
  >
    <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-foreground/80" />
    <div className="h-52 overflow-hidden rounded-[1.1rem] bg-background p-3">
      <Screen platform={platform} screen={screen} />
    </div>
  </div>
);

export default PhoneMock;
