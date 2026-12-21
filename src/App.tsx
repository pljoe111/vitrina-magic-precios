import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ManualProfesional from "./pages/ManualProfesional";
import ManualConfirmacion from "./pages/ManualConfirmacion";
import TestResults from "./pages/TestResults";
import Calculadora from "./pages/Calculadora";
import AlchemAdmin from "./pages/AlchemAdmin";
import AdminLeads from "./pages/AdminLeads";
import QuoteGenerator from "./pages/QuoteGenerator";
import AdminCatalogExport from "./pages/AdminCatalogExport";
import AdminBatches from "./pages/AdminBatches";
import LeadQuick from "./pages/LeadQuick";
import AvisoSignal from "./pages/AvisoSignal";
import SignalTutorial from "./pages/SignalTutorial";
import NoticeBanner from "./components/NoticeBanner";
import SignalNoticePopup from "./components/signal/SignalNoticePopup";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <NoticeBanner />
        <SignalNoticePopup />
        <Routes>
          <Route path="/" element={<ManualProfesional />} />
          <Route path="/catalogo" element={<Index />} />
          <Route path="/test-results" element={<TestResults />} />
          <Route path="/calculadora" element={<Calculadora />} />
          <Route path="/manual-confirmacion" element={<ManualConfirmacion />} />
          <Route path="/alchem-admin" element={<AlchemAdmin />} />
          <Route path="/alchem-admin/leads" element={<AdminLeads />} />
          <Route path="/alchem-admin/cotizador" element={<QuoteGenerator />} />
          <Route path="/alchem-admin/catalogo" element={<AdminCatalogExport />} />
          <Route path="/alchem-admin/batches" element={<AdminBatches />} />
          <Route path="/protocol-manual" element={<LeadQuick />} />
          <Route path="/lead" element={<Navigate to="/protocol-manual" replace />} />
          <Route path="/aviso" element={<AvisoSignal />} />
          <Route path="/signal" element={<SignalTutorial />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
