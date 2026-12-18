import { useSyncExternalStore } from "react";
import { assinarMeusAgendamentos, converterAgendamentos, lerMeusAgendamentosBrutos } from "@/infra/meusAgendamentos";

export function useMeusAgendamentos() {
  return converterAgendamentos(useSyncExternalStore(assinarMeusAgendamentos, lerMeusAgendamentosBrutos));
}
