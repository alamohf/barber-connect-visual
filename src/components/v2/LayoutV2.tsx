import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import { useAssinatura } from "@/contexts/AssinaturaContext";
import { barbeariaRepository } from "@/infra";
import { LOCALIZACAO_PADRAO } from "@/features/mapa/useLocalizacao";
import { SimulacaoContext, type ModoSimulacao } from "./simulacao";
import { TopNavigation } from "./TopNavigation";

/** Casca do protótipo V2: barra de simulação e cabeçalho em todas as telas. */
export function LayoutV2() {
  const [modo, setModo] = useState<ModoSimulacao>("cliente");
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

  return (
    <SimulacaoContext.Provider value={{ modo, mudarModo, exemplo }}>
      <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
        <TopNavigation />
        <Outlet />
      </div>
    </SimulacaoContext.Provider>
  );
}
