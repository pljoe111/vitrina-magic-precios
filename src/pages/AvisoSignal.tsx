import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import SignalNotice from "@/components/signal/SignalNotice";

const AvisoSignal = () => {
  return (
    <main className="min-h-screen bg-secondary/40">
      <div className="mx-auto w-full max-w-2xl px-5 pb-16 pt-8">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <img src={logo} alt="ALCHEM" className="h-10 w-10" />
          <div className="leading-none">
            <p className="font-display text-base font-bold tracking-wide text-foreground">ALCHEM</p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Certified Pure</p>
          </div>
        </Link>
        <SignalNotice />
      </div>
    </main>
  );
};

export default AvisoSignal;
