
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { SubscriptionTier } from "@/domain";

const STORAGE_KEY = "barber-connect-assinatura-tier";

interface AssinaturaContexto {
  tier: SubscriptionTier;
  tierSimulado: SubscriptionTier | null;
  atualizarPlano: (novoPlano: SubscriptionTier) => void;
}

const AssinaturaContext = createContext<AssinaturaContexto | undefined>(
  undefined,
);

function lerPlanoSalvo(): SubscriptionTier | null {
  if (typeof window === "undefined") return null;

  const salvo = localStorage.getItem(STORAGE_KEY);

  return salvo === "free" || salvo === "pro" ? salvo : null;
}

export function AssinaturaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tierSimulado, setTierSimulado] =
    useState<SubscriptionTier | null>(lerPlanoSalvo);

  const tier: SubscriptionTier = tierSimulado ?? "free";

  function atualizarPlano(novoPlano: SubscriptionTier) {
    localStorage.setItem(STORAGE_KEY, novoPlano);
    setTierSimulado(novoPlano);
  }

  return (
    <AssinaturaContext.Provider
      value={{ tier, tierSimulado, atualizarPlano }}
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
