import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";
import signalLogo from "@/assets/signal/signal-logo.svg.asset.json";
import googlePlayBadge from "@/assets/signal/google-play-es.png.asset.json";
import appStoreBadge from "@/assets/signal/app-store-es.svg.asset.json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PhoneMock, { type Platform, type StepScreen } from "@/components/signal/PhoneMock";
import {
  NOTICE_PATH,
  SIGNAL_ANDROID_URL,
  SIGNAL_IOS_URL,
  SIGNAL_LINK,
  SIGNAL_USERNAME,
} from "@/lib/contact";

interface Step {
  screen: StepScreen;
  title: string;
  body: string;
}

const steps = (platform: Platform): Step[] => {
  const android = platform === "android";
  return [
    {
      screen: "store",
      title: android ? "Abre Google Play" : "Abre el App Store",
      body: android
        ? "En tu teléfono Android abre la tienda Google Play y busca “Signal”. También puedes tocar el botón de abajo para ir directo."
        : "En tu iPhone abre el App Store y busca “Signal”. También puedes tocar el botón de abajo para ir directo.",
    },
    {
      screen: "install",
      title: "Instala Signal – Mensajería privada",
      body: android
        ? "Verifica que el desarrollador sea Signal Foundation y toca “Instalar”. Es gratis."
        : "Verifica que el desarrollador sea Signal Messenger, LLC y toca “Obtener”. Confirma con Face ID, Touch ID o tu contraseña. Es gratis.",
    },
    {
      screen: "permissions",
      title: "Abre la app y acepta los permisos",
      body: "Toca “Continuar”. Activa las notificaciones para enterarte cuando te respondamos. El acceso a tus contactos es opcional.",
    },
    {
      screen: "phone",
      title: "Registra tu número",
      body: "Escribe tu número de teléfono con la lada de tu país (+52 para México). Recibirás un código por SMS: escríbelo para confirmar.",
    },
    {
      screen: "pin",
      title: "Crea tu PIN y tu perfil",
      body: "Elige un PIN que recuerdes; protege tu cuenta si cambias de teléfono. Después escribe el nombre con el que quieres aparecer.",
    },
    {
      screen: "chat",
      title: "Escríbenos",
      body: `Toca el botón “Escribir a Alchem por Signal” de esta página. Si prefieres buscarnos, en Signal toca el lápiz de nuevo mensaje y busca el usuario ${SIGNAL_USERNAME}.`,
    },
  ];
};

const detectPlatform = (): Platform =>
  typeof navigator !== "undefined" && /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent) ? "ios" : "android";

const StoreBadge = ({ platform }: { platform: Platform }) =>
  platform === "android" ? (
    <a href={SIGNAL_ANDROID_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
      <img src={googlePlayBadge.url} alt="Disponible en Google Play" className="h-16 w-auto" />
    </a>
  ) : (
    <a href={SIGNAL_IOS_URL} target="_blank" rel="noopener noreferrer" className="inline-block p-2.5">
      <img src={appStoreBadge.url} alt="Descárgalo en el App Store" className="h-11 w-auto" />
    </a>
  );

const StepList = ({ platform }: { platform: Platform }) => (
  <ol className="space-y-4">
    {steps(platform).map((step, i) => (
      <li
        key={step.screen}
        className="grid gap-5 rounded-lg border border-border bg-card p-5 shadow-card sm:grid-cols-[1fr_auto] sm:items-center"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-signal text-sm font-bold text-signal-foreground">
              {i + 1}
            </span>
            <h2 className="text-lg font-bold leading-tight text-foreground">{step.title}</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          {i === 0 && (
            <div className="mt-3">
              <StoreBadge platform={platform} />
            </div>
          )}
        </div>
        <PhoneMock platform={platform} screen={step.screen} />
      </li>
    ))}
  </ol>
);

const SignalTutorial = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get("os");
  const platform: Platform = requested === "ios" || requested === "android" ? requested : detectPlatform();

  const setPlatform = (value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("os", value);
        return next;
      },
      { replace: true },
    );

  return (
    <main className="min-h-screen bg-secondary/40">
      <div className="mx-auto w-full max-w-2xl px-5 pb-28 pt-8">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="ALCHEM" className="h-9 w-9" />
            <p className="font-display text-sm font-bold tracking-wide text-foreground">ALCHEM</p>
          </Link>
          <Link
            to={NOTICE_PATH}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al aviso
          </Link>
        </div>

        <header className="mb-8 text-center">
          <img src={signalLogo.url} alt="Signal" className="mx-auto h-20 w-20 rounded-[1.25rem] shadow-card" />
          <h1 className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Cómo instalar Signal en tu teléfono
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
            Toma unos 3 minutos y es gratis. Signal cifra tus conversaciones para que solo tú y Alchem puedan
            leerlas.
          </p>
        </header>

        <Tabs value={platform} onValueChange={setPlatform}>
          <TabsList className="mb-6 grid h-14 w-full grid-cols-2 rounded-full p-1.5">
            <TabsTrigger value="android" className="h-full rounded-full text-base font-semibold">
              Android
            </TabsTrigger>
            <TabsTrigger value="ios" className="h-full rounded-full text-base font-semibold">
              iPhone (iOS)
            </TabsTrigger>
          </TabsList>
          <TabsContent value="android">
            <StepList platform="android" />
          </TabsContent>
          <TabsContent value="ios">
            <StepList platform="ios" />
          </TabsContent>
        </Tabs>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Las pantallas son ilustraciones de referencia; la app puede verse un poco distinta según su versión.
        </p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-5 py-3 backdrop-blur">
        <a
          href={SIGNAL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto flex h-14 w-full max-w-2xl items-center justify-center gap-2 rounded-full bg-signal px-6 text-base font-bold text-signal-foreground transition-opacity hover:opacity-90"
        >
          Escribir a Alchem por Signal
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </main>
  );
};

export default SignalTutorial;
