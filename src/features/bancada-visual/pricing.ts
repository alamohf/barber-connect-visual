import type {
  AcabamentoPezinho, AlturaTopo, BancadaSelection, BarbaOpcao,
  CalculoResultado, ItemDetalhado, PenteLaterais,
} from './types';

export interface OpcaoMeta<T extends string> {
  id: T;
  titulo: string;
  subtitulo: string;
  preco: number; // R$
  tempoMin: number;
}

/**
 * Preços/tempos de altura, pente, pezinho, barba e sobrancelha
 */
export const ALTURAS_TOPO: OpcaoMeta<AlturaTopo>[] = [
  { id: 'baixo', titulo: 'Baixo', subtitulo: 'Bem curto e prático', preco: 0, tempoMin: 0 },
  { id: 'medio', titulo: 'Médio', subtitulo: 'Equilíbrio para pentear', preco: 0, tempoMin: 0 },
  { id: 'alto', titulo: 'Alto', subtitulo: 'Volume preservado no topo', preco: 5, tempoMin: 5 },
];

export const PENTES_LATERAIS: OpcaoMeta<PenteLaterais>[] = [
  { id: 'pente0', titulo: 'Pente 0 / Navalhado', subtitulo: 'Rente à pele (zero)', preco: 5, tempoMin: 5 },
  { id: 'pente1', titulo: 'Pente 1 (3 mm)', subtitulo: 'Curto marcado', preco: 0, tempoMin: 0 },
  { id: 'pente2', titulo: 'Pente 2 (6 mm)', subtitulo: 'Médio confortável', preco: 0, tempoMin: 0 },
  { id: 'pente3', titulo: 'Pente 3 (9 mm)', subtitulo: 'Mais cheio nas laterais', preco: 0, tempoMin: 0 },
];

export const ACABAMENTOS_PEZINHO: OpcaoMeta<AcabamentoPezinho>[] = [
  { id: 'natural', titulo: 'Natural', subtitulo: 'Contorno suave sem marcar', preco: 0, tempoMin: 0 },
  { id: 'marcado', titulo: 'Marcado / Quadrado', subtitulo: 'Linhas retas na navalha', preco: 5, tempoMin: 5 },
  { id: 'disfarcado', titulo: 'Disfarçado', subtitulo: 'Leve degradê na nuca', preco: 5, tempoMin: 5 },
];

export const BARBA_OPCOES: OpcaoMeta<BarbaOpcao>[] = [
  { id: 'sem_barba', titulo: 'Sem Barba', subtitulo: 'Apenas cabelo desta vez', preco: 0, tempoMin: 0 },
  { id: 'aparar', titulo: 'Aparar / Alinhar', subtitulo: 'Acerto de altura e contorno', preco: 20, tempoMin: 15 },
  { id: 'barba_completa', titulo: 'Barba Completa / Terapia', subtitulo: 'Toalha quente, navalha e hidratação', preco: 35, tempoMin: 25 },
];

export const SOBRANCELHA_EXTRA = {
  titulo: 'Sobrancelha',
  subtitulo: 'Limpeza e alinhamento na navalha/pinça',
  preco: 15,
  tempoMin: 10,
};

/**
 * Base do topo por estilo do CATÁLOGO EXISTENTE
 */
export const ESTILO_BASE: Record<string, { preco: number; tempoMin: number }> = {
  fade: { preco: 45, tempoMin: 40 },
  social: { preco: 35, tempoMin: 30 },
  buzz: { preco: 30, tempoMin: 20 },
  crew: { preco: 30, tempoMin: 20 },
  undercut: { preco: 45, tempoMin: 40 }, // estimado
  pompadour: { preco: 40, tempoMin: 35 }, // estimado
};
export const ESTILO_FALLBACK = { preco: 35, tempoMin: 30 };

const find = <T extends string>(list: OpcaoMeta<T>[], id: T, fallback: number) =>
  list.find((o) => o.id === id) ?? list[fallback];

/** Texto de preço/tempo adicional: "+ R$ 5,00 · +5 min" ou "Incluso". */
export const textoAdicional = (preco: number, tempoMin: number, semCusto = 'Incluso') =>
  preco > 0 ? `+ ${formatarMoeda(preco)} · +${tempoMin} min` : semCusto;

export const formatarMoeda = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;
export const formatarTempo = (min: number) => {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
};

export function calcular(sel: BancadaSelection, nomeEstilo: (id: string) => string = (id) => id): CalculoResultado {
  const estilo = ESTILO_BASE[sel.estiloTopoId] ?? ESTILO_FALLBACK;
  const altura = find(ALTURAS_TOPO, sel.alturaTopo, 1);
  const pente = find(PENTES_LATERAIS, sel.penteLaterais, 1);
  const pezinho = find(ACABAMENTOS_PEZINHO, sel.acabamentoPezinho, 0);
  const barba = find(BARBA_OPCOES, sel.barba, 0);

  const itensDetalhados: ItemDetalhado[] = [
    {
      categoria: 'Topo e Estilo',
      rotulo: `${nomeEstilo(sel.estiloTopoId)} · Altura ${altura.titulo}`,
      precoAdicional: estilo.preco + altura.preco,
      tempoAdicionalMin: estilo.tempoMin + altura.tempoMin,
    },
    { categoria: 'Laterais', rotulo: pente.titulo, precoAdicional: pente.preco, tempoAdicionalMin: pente.tempoMin },
    { categoria: 'Acabamento (Pezinho)', rotulo: pezinho.titulo, precoAdicional: pezinho.preco, tempoAdicionalMin: pezinho.tempoMin },
    { categoria: 'Barba', rotulo: barba.titulo, precoAdicional: barba.preco, tempoAdicionalMin: barba.tempoMin },
  ];
  if (sel.sobrancelha) {
    itensDetalhados.push({
      categoria: 'Extra',
      rotulo: SOBRANCELHA_EXTRA.titulo,
      precoAdicional: SOBRANCELHA_EXTRA.preco,
      tempoAdicionalMin: SOBRANCELHA_EXTRA.tempoMin,
    });
  }
  return {
    valorTotal: itensDetalhados.reduce((s, i) => s + i.precoAdicional, 0),
    tempoEstimadoMin: itensDetalhados.reduce((s, i) => s + i.tempoAdicionalMin, 0),
    itensDetalhados,
  };
}
