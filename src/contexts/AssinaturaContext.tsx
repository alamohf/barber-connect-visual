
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
  atualizarPlano: (novoPlano: SubscriptionTier) => void;
}

const AssinaturaContext = createContext<AssinaturaContexto | undefined>(
  undefined,
);

function lerPlanoSalvo(): SubscriptionTier {
  if (typeof window === "undefined") return "free";

  return localStorage.getItem(STORAGE_KEY) === "pro" ? "pro" : "free";
}

export function AssinaturaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tier, setTier] = useState<SubscriptionTier>(lerPlanoSalvo);

  function atualizarPlano(novoPlano: SubscriptionTier) {
    localStorage.setItem(STORAGE_KEY, novoPlano);
    setTier(novoPlano);
  }

  return (
    <AssinaturaContext.Provider value={{ tier, atualizarPlano }}>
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
