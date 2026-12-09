import type { SubscriptionTier } from './assinatura';

export interface Coordenadas {
  lat: number;
  lng: number;
}

/** Raios de busca oferecidos no filtro (km). */
export type RaioKm = 5 | 10 | 20;

export interface ServicoBarbearia {
  id: string;
  nome: string;
  preco: number; // R$
  duracaoMin: number;
}

/**
 * Estabelecimento/profissional exibido no mapa e no perfil.
 *
 * PENDENTE (decisão do time): hoje o banco separa `barbearias` e `profissionais`,
 * enquanto o protótipo trata tudo como um registro único. Este contrato segue o protótipo.
 * Se o modelo mudar, ajuste aqui e na implementação de `src/infra/neon/`.
 */
export interface Barbearia {
  id: string;
  nome: string;
  profissional: string;
  endereco: string;
  bairro: string;
  cidade: string;
  localizacao: Coordenadas;
  /** Barbeiro surdo (atende clientes ouvintes pela Bancada Visual). */
  isDeafProfessional: boolean;
  /** Barbearia inclusiva (atende clientes surdos em Libras). */
  librasSupport: boolean;
  /** Menu visual (Bancada Visual) ativo na cadeira. */
  visualMenuActive: boolean;
  plano: SubscriptionTier;
  whatsapp?: string;
  horarioFuncionamento?: string;
  avaliacao?: number;
  bio?: string;
  servicos: ServicoBarbearia[];
}

/** Resultado da busca por proximidade: a barbearia + distância calculada no banco (PostGIS). */
export interface BarbeariaProxima extends Barbearia {
  distanciaKm: number;
}

export interface FiltrosBusca {
  origem: Coordenadas;
  raioKm: RaioKm;
  apenasBarbeiroSurdo?: boolean;
  apenasLibras?: boolean;
  apenasBancadaVisual?: boolean;
}
