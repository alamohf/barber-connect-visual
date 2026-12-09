/** Plano da barbearia. Pro tem prioridade no mapa, WhatsApp liberado e Bancada Visual. */
export type SubscriptionTier = 'free' | 'pro';

export interface Assinatura {
  barbeariaId: string;
  tier: SubscriptionTier;
  /** ISO 8601. Ausente no plano free. */
  inicioEm?: string;
  /** ISO 8601. Fim do trial ou do período pago. */
  expiraEm?: string;
}

/** Regras de negócio do plano em um único lugar (não espalhar `tier === 'pro'` pela UI). */
export const podeUsarBancadaVisual = (tier: SubscriptionTier): boolean => tier === 'pro';
export const podeExibirWhatsapp = (tier: SubscriptionTier): boolean => tier === 'pro';
