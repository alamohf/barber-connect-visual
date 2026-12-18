import { ArrowUpDown, EarOff, Hand, Monitor, type LucideIcon } from "lucide-react";
import type { FiltrosBusca, RaioKm } from "@/domain";

export type FiltrosMapa = Omit<FiltrosBusca, "origem">;
type ChaveTipo = "apenasBarbeiroSurdo" | "apenasLibras" | "apenasBancadaVisual";

const TIPOS: { chave: ChaveTipo; rotulo: string; Icone: LucideIcon; ativo: string }[] = [
  { chave: "apenasBarbeiroSurdo", rotulo: "Barbeiro Surdo", Icone: EarOff, ativo: "border-blue-700 bg-blue-700 text-white" },
  { chave: "apenasLibras", rotulo: "Atendimento em Libras", Icone: Hand, ativo: "border-teal-700 bg-teal-700 text-white" },
  { chave: "apenasBancadaVisual", rotulo: "Apenas Bancada Visual", Icone: Monitor, ativo: "border-slate-900 bg-slate-900 text-white" },
];

const RAIOS: RaioKm[] = [5, 10, 20];
const INATIVO = "border-slate-300 bg-white text-slate-800 hover:bg-slate-50";
const BOTAO = "flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors";

interface Props {
  valor: FiltrosMapa;
  onChange: (valor: FiltrosMapa) => void;
  soDistancia: boolean;
  onSoDistancia: (valor: boolean) => void;
}

export function Filtros({ valor, onChange, soDistancia, onSoDistancia }: Props) {
  return (
    <section aria-label="Filtros de busca e distância" className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Raio de distância" className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700" aria-hidden>Raio:</span>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
            {RAIOS.map((raio) => (
              <button
                key={raio}
                type="button"
                aria-pressed={valor.raioKm === raio}
                onClick={() => onChange({ ...valor, raioKm: raio })}
                className={`min-h-10 whitespace-nowrap rounded-lg px-3 text-xs font-bold tabular-nums ${
                  valor.raioKm === raio ? "bg-slate-950 text-white" : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {raio} km
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-pressed={soDistancia}
          onClick={() => onSoDistancia(!soDistancia)}
          className={`${BOTAO} justify-center ${soDistancia ? "border-slate-950 bg-slate-950 text-white" : INATIVO}`}
        >
          <ArrowUpDown className="h-4 w-4" aria-hidden />
          Ordenar só por distância
        </button>
      </div>
      <div role="group" aria-label="Tipo de atendimento" className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
        {TIPOS.map(({ chave, rotulo, Icone, ativo }) => (
          <button
            key={chave}
            type="button"
            aria-pressed={!!valor[chave]}
            onClick={() => onChange({ ...valor, [chave]: !valor[chave] })}
            className={`${BOTAO} ${valor[chave] ? ativo : INATIVO}`}
          >
            <Icone className="h-4 w-4" aria-hidden />
            {rotulo}
          </button>
        ))}
      </div>
    </section>
  );
}
