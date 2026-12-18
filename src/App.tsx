import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
  useNavigate,
  Link,
  Navigate,
} from "react-router-dom";

import { SelectionProvider } from "@/contexts/SelectionContext";
import { CustomStylesProvider } from "@/contexts/CustomStylesContext";
import {
  AssinaturaProvider,
  useAssinatura,
} from "@/contexts/AssinaturaContext";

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
import { AssinaturaPage } from "@/features/assinatura";
import { MapaPage } from "@/features/mapa";
import { BloqueioPro } from "@/components/v2/BloqueioPro";
import { LayoutV2 } from "@/components/v2/LayoutV2";
import { useSimulacao } from "@/components/v2/simulacao";
import { barbeariaRepository } from "@/infra";

const queryClient = new QueryClient();

function BancadaVisualRota() {
  const [searchParams] = useSearchParams();
  const barbeariaId = searchParams.get("barbearia");
  const navigate = useNavigate();
  const { modo, mudarModo } = useSimulacao();
  const { planosSimulados, atualizarPlano } = useAssinatura();

  const {
    data: estabelecimento,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["barbearia", barbeariaId],
    queryFn: () => barbeariaRepository.obterPorId("barbearia", barbeariaId!),
    enabled: Boolean(barbeariaId),
  });

  const voltar = () => navigate("/");

  // Sem barbearia no endereço, vale a simulação de perfil da barra do topo.
  if (!barbeariaId) {
    return modo === "free" ? (
      <BloqueioPro motivo="Você está testando o perfil Barbeiro Free." onAtivar={() => mudarModo("pro")} onVoltar={voltar} />
    ) : (
      <BancadaVisualPage />
    );
  }

  if (isLoading) {
    return <main className="flex min-h-[50vh] items-center justify-center">Carregando informações da barbearia...</main>;
  }

  if (isError || estabelecimento?.tipo !== "barbearia") {
    return (
      <main className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
        <p>Não foi possível encontrar essa barbearia.</p>
        <Link to="/" className="font-semibold underline">Voltar ao Mapa</Link>
      </main>
    );
  }

  return (
    <BancadaVisualGate
      assinatura={{ tier: planosSimulados[barbeariaId] ?? estabelecimento.plano }}
      bloqueio={
        <BloqueioPro
          motivo={`${estabelecimento.nome} está no plano Free.`}
          onAtivar={() => atualizarPlano(barbeariaId, "pro")}
          onVoltar={voltar}
        />
      }
    >
      <BancadaVisualPage />
    </BancadaVisualGate>
  );
}

/** Perfil e agendamento agora são a janela sobre o mapa, como no V2. */
function AbrirNoMapa({ parametro }: { parametro: string }) {
  const id = useSearchParams()[0].get(parametro);
  return <Navigate to={id ? `/?barbearia=${encodeURIComponent(id)}` : "/"} replace />;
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
                <Route path="/haircut" element={<HaircutCatalog />} />
                <Route path="/haircut/details" element={<HaircutDetails />} />
                <Route path="/beard" element={<BeardCatalog />} />
                <Route path="/beard/details" element={<BeardDetails />} />
                <Route path="/confirmation" element={<Confirmation />} />
                <Route path="/barber-view" element={<BarberView />} />

                <Route element={<LayoutV2 />}>
                  <Route path="/" element={<MapaPage />} />
                  <Route path="/mapa" element={<MapaPage />} />
                  <Route path="/atendimento-visual" element={<BancadaVisualRota />} />
                  <Route path="/assinatura" element={<AssinaturaPage />} />
                </Route>
                <Route path="/perfil-barbearia" element={<AbrirNoMapa parametro="id" />} />
                <Route path="/agendamento" element={<AbrirNoMapa parametro="barbeariaId" />} />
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