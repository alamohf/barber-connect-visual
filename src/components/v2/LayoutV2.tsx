import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Outlet, useLocation } from "react-router-dom";
import { useAssinatura } from "@/contexts/AssinaturaContext";
import { barbeariaRepository } from "@/infra";
import { LOCALIZACAO_PADRAO } from "@/features/mapa/useLocalizacao";
import { LoginModal } from "./LoginModal";
import { AGENDAMENTOS_DE_EXEMPLO, PainelProVsFree } from "./PainelProVsFree";
import { SimulacaoContext, type ModoSimulacao } from "./simulacao";
import { TopNavigation } from "./TopNavigation";
import { useMeusAgendamentos } from "./useMeusAgendamentos";

/** Casca do protótipo V2: barra de simulação e cabeçalho em todas as telas. */
export function LayoutV2() {
  const [modo, setModo] = useState<ModoSimulacao>("cliente");
  const [loginAberto, setLoginAberto] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  const { pathname } = useLocation();
  const feitos = useMeusAgendamentos().length;
  const { atualizarPlano } = useAssinatura();

  // A primeira barbearia Free em ordem alfabética.
  const exemplo = useQuery({
    queryKey: ["simulacao", "exemplo"],
    queryFn: async () => {
      const todas = await barbeariaRepository.buscarProximas({ origem: LOCALIZACAO_PADRAO, raioKm: 20 });
      const free = todas.filter((e) => e.tipo === "barbearia" && e.plano === "free");
      return free.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))[0] ?? null;
    },
  }).data ?? undefined;

  function mudarModo(novo: ModoSimulacao) {
    setModo(novo);
    if (exemplo) atualizarPlano(exemplo.id, novo === "pro" ? "pro" : "free");
  }

  const barbeiro = modo !== "cliente";
  const painel = (
    <PainelProVsFree
      nomeBarbearia={exemplo?.nome ?? "Sua barbearia"}
      isPro={modo === "pro"}
      totalAgendamentos={feitos + AGENDAMENTOS_DE_EXEMPLO}
      onAtivarPro={() => {
        mudarModo("pro");
        setPainelAberto(false);
      }}
      onVoltarFree={() => mudarModo("free")}
    />
  );

  return (
    <SimulacaoContext.Provider value={{ modo, mudarModo, exemplo }}>
      <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
        <TopNavigation onAbrirLogin={() => setLoginAberto(true)} />

        {/* Atalho para o painel quando o perfil simulado é de barbeiro */}
        {barbeiro && (
          <div className="bg-amber-100 border-b border-amber-200 px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm">
              <span className="font-semibold text-amber-950">
                📊 Painel do Barbeiro ({modo === "pro" ? "Plano Pro" : "Plano Free"}): Acompanhe seus ganhos e clientes novos.
              </span>
              <button
                type="button"
                onClick={() => setPainelAberto(true)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-slate-950 text-white font-bold hover:bg-slate-800 cursor-pointer shrink-0"
              >
                Abrir Painel de Desempenho
              </button>
            </div>
          </div>
        )}

        {barbeiro && (pathname === "/" || pathname === "/mapa") ? (
          <div className="space-y-6 pb-12">
            <Outlet />
            <div className="max-w-7xl mx-auto px-3 sm:px-6">{painel}</div>
          </div>
        ) : (
          <Outlet />
        )}

        <LoginModal
          open={loginAberto}
          onClose={() => setLoginAberto(false)}
          onLogin={(perfil) => {
            mudarModo(perfil);
            setPainelAberto(true);
          }}
        />

        {painelAberto && barbeiro && (
          <div
            className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-painel-barbeiro"
          >
            <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
                <h3 id="modal-painel-barbeiro" className="font-display text-lg font-bold text-slate-950">
                  Painel de Desempenho e Ganhos do Barbeiro
                </h3>
                <button
                  type="button"
                  onClick={() => setPainelAberto(false)}
                  className="min-h-[40px] px-3 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                >
                  Fechar
                </button>
              </div>
              {painel}
            </div>
          </div>
        )}
      </div>
    </SimulacaoContext.Provider>
  );
}
