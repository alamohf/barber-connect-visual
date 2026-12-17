import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { SubscriptionTier } from "@/domain";

const STORAGE_KEY = "barber-connect-assinaturas-simuladas";

type PlanosSimulados = Record<string, SubscriptionTier>;

interface AssinaturaContexto {
  planosSimulados: PlanosSimulados;
  atualizarPlano: (
    barbeariaId: string,
    novoPlano: SubscriptionTier,
  ) => void;
}

const AssinaturaContext = createContext<AssinaturaContexto | undefined>(
  undefined,
);

function lerPlanosSalvos(): PlanosSimulados {
  if (typeof window === "undefined") return {};

  try {
    const salvo = localStorage.getItem(STORAGE_KEY);

    if (!salvo) return {};

    const dados: unknown = JSON.parse(salvo);

    if (
      typeof dados !== "object" ||
      dados === null ||
      Array.isArray(dados)
    ) {
      return {};
    }

    const planos: PlanosSimulados = {};

    for (const [id, plano] of Object.entries(dados)) {
      if (plano === "free" || plano === "pro") {
        planos[id] = plano;
      }
    }

    return planos;
  } catch {
    return {};
  }
}

export function AssinaturaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [planosSimulados, setPlanosSimulados] =
    useState<PlanosSimulados>(lerPlanosSalvos);

  function atualizarPlano(
    barbeariaId: string,
    novoPlano: SubscriptionTier,
  ) {
    if (!barbeariaId.trim()) return;

    const atualizados = {
      ...planosSimulados,
      [barbeariaId]: novoPlano,
    };

    setPlanosSimulados(atualizados);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(atualizados),
      );
    } catch {
      // A alteração continua válida durante esta sessão.
    }
  }

  return (
    <AssinaturaContext.Provider
      value={{ planosSimulados, atualizarPlano }}
    >
      {children}
    </AssinaturaContext.Provider>
  );
}

export function useAssinatura() {
  const contexto = useContext(AssinaturaContext);

  if (!contexto) {
    throw new Error(
      "useAssinatura deve ser utilizado dentro de AssinaturaProvider.",
    );
  }

  return contexto;
}