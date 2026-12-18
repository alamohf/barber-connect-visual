import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
} from "react-router-dom";

import { SelectionProvider } from "@/contexts/SelectionContext";
import { CustomStylesProvider } from "@/contexts/CustomStylesContext";
import {
  AssinaturaProvider,
  useAssinatura,
} from "@/contexts/AssinaturaContext";

import Index from "./pages/Index";
import HaircutCatalog from "./pages/HaircutCatalog";
import HaircutDetails from "./pages/HaircutDetails";
import BeardCatalog from "./pages/BeardCatalog";
import BeardDetails from "./pages/BeardDetails";
import Confirmation from "./pages/Confirmation";
import BarberView from "./pages/BarberView";
import NotFound from "./pages/NotFound";

import {
  BancadaVisualPage,
  BancadaVisualGate,
} from "@/features/bancada-visual";
import {
  PerfilBarbeariaPage,
  AgendamentoPage,
} from "@/features/perfil-agendamento";
import { AssinaturaPage } from "@/features/assinatura";
import { MapaPage } from "@/features/mapa";
import { barbeariaRepository } from "@/infra";

const queryClient = new QueryClient();

function BancadaVisualRota() {
  const [searchParams] = useSearchParams();
  const barbeariaId = searchParams.get("barbearia");

  const { planosSimulados } = useAssinatura();

  const {
    data: estabelecimento,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["barbearia", barbeariaId],
    queryFn: () =>
      barbeariaRepository.obterPorId("barbearia", barbeariaId!),
    enabled: Boolean(barbeariaId),
  });

  // Acesso sem identificação de barbearia:
  // abre a Bancada Visual normalmente como demonstração.
  if (!barbeariaId) {
    return <BancadaVisualPage />;
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Carregando informações da barbearia...
      </main>
    );
  }

  if (isError || estabelecimento?.tipo !== "barbearia") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p>Não foi possível encontrar essa barbearia.</p>
        <a href="/mapa" className="text-primary underline">
          Voltar ao mapa
        </a>
      </main>
    );
  }

  const tier =
    planosSimulados[barbeariaId] ?? estabelecimento.plano;

  const rotaAssinatura =
    `/assinatura?recurso=bancada-visual&barbeariaId=${encodeURIComponent(barbeariaId)}`;

  return (
    <BancadaVisualGate
      assinatura={{ tier }}
      bloqueio={
        <main className="flex min-h-screen items-center justify-center p-6">
          <div className="max-w-md space-y-4 text-center">
            <h1 className="text-2xl font-bold">
              Recurso exclusivo do plano Pro
            </h1>
            <p className="text-muted-foreground">
              A Bancada Visual está disponível para barbearias
              com assinatura Pro.
            </p>
            <a
              href={rotaAssinatura}
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2 text-primary-foreground"
            >
              Conhecer plano Pro
            </a>
          </div>
        </main>
      }
    >
      <BancadaVisualPage />
    </BancadaVisualGate>
  );
}

const App = () => (
  <AssinaturaProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CustomStylesProvider>
          <SelectionProvider>
            <Toaster />
            <Sonner />

            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/haircut" element={<HaircutCatalog />} />
                <Route path="/haircut/details" element={<HaircutDetails />} />
                <Route path="/beard" element={<BeardCatalog />} />
                <Route path="/beard/details" element={<BeardDetails />} />
                <Route path="/confirmation" element={<Confirmation />} />
                <Route path="/barber-view" element={<BarberView />} />

                <Route
                  path="/perfil-barbearia"
                  element={<PerfilBarbeariaPage />}
                />

                <Route
                  path="/agendamento"
                  element={<AgendamentoPage />}
                />

                <Route
                  path="/assinatura"
                  element={<AssinaturaPage />}
                />

                <Route
                  path="/atendimento-visual"
                  element={<BancadaVisualRota />}
                />

                <Route path="/mapa" element={<MapaPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </SelectionProvider>
        </CustomStylesProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </AssinaturaProvider>
);

export default App;