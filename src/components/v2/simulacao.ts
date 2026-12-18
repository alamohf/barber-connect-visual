import { createContext, useContext } from "react";

export type ModoSimulacao = "cliente" | "free" | "pro";

export interface Simulacao {
  modo: ModoSimulacao;
  mudarModo: (modo: ModoSimulacao) => void;
  /** Barbearia usada pela simulação de perfil. */
  exemplo?: { id: string; nome: string };
}

export const SimulacaoContext = createContext<Simulacao>({ modo: "cliente", mudarModo: () => {} });

export const useSimulacao = () => useContext(SimulacaoContext);
