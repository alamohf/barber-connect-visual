import { EarOff, Hand, MessageCircle, Monitor, Scissors, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { podeExibirWhatsapp, type EstabelecimentoProximo } from "@/domain";
import { ehPro } from "./pins";

const km = (valor: number) => `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface Props {
  itens: EstabelecimentoProximo[];
  selecionado?: string;
  onDetalhes: (chave: string) => void;
}

export function ListaResultados({ itens, selecionado, onDetalhes }: Props) {
  if (itens.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <Scissors className="mx-auto mb-2 h-8 w-8 text-slate-400" aria-hidden />
        <p className="text-sm font-semibold">Nenhum resultado com esses filtros.</p>
        <p className="mt-1 text-xs text-slate-600">Aumente o raio ou desmarque um dos filtros.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {itens.map((item) => {
        const chave = `${item.tipo}-${item.id}`;
        const pro = ehPro(item);
        const barbearia = item.tipo === "barbearia" ? item : undefined;
        const precos = barbearia?.servicos.map((s) => s.preco) ?? [];
        const whatsapp = barbearia && podeExibirWhatsapp(barbearia.plano) ? barbearia.whatsapp?.replace(/\D/g, "") : undefined;

        return (
          <li key={chave}>
            <article
              className={`rounded-2xl border bg-white p-4 ${
                selecionado === chave ? "border-slate-950 ring-2 ring-slate-950/10" : pro ? "border-amber-300" : "border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {pro && (
                    <p className="mb-0.5 flex items-center gap-1 text-xs font-bold text-amber-800">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-600" aria-hidden /> Destaque
                    </p>
                  )}
                  <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold leading-snug">{item.nome}</h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {barbearia ? `${barbearia.endereco} · ${barbearia.bairro}` : "Profissional autônomo"}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold tabular-nums">{km(item.distanciaKm)}</span>
              </div>

              {barbearia && (precos.length > 0 || barbearia.avaliacao != null) && (
                <p className="mt-2.5 flex flex-wrap gap-x-2.5 text-xs font-semibold tabular-nums text-slate-700">
                  {precos.length > 0 && <span>A partir de {reais(Math.min(...precos))}</span>}
                  {barbearia.avaliacao != null && <span>★ {barbearia.avaliacao.toFixed(1).replace(".", ",")}</span>}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                {item.tipo === "profissional" && item.isDeafProfessional && (
                  <span className="flex items-center gap-1 text-blue-800"><EarOff className="h-3.5 w-3.5" aria-hidden /> Barbeiro Surdo</span>
                )}
                {barbearia?.librasSupport && (
                  <span className="flex items-center gap-1 text-teal-800"><Hand className="h-3.5 w-3.5" aria-hidden /> Libras</span>
                )}
                {barbearia?.visualMenuActive && (
                  <span className="flex items-center gap-1 text-slate-800"><Monitor className="h-3.5 w-3.5" aria-hidden /> Bancada Visual</span>
                )}
              </div>

              {barbearia && (
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                  <Link
                    to={`/perfil-barbearia?id=${encodeURIComponent(barbearia.id)}`}
                    className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Ver Perfil e Agendar
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDetalhes(chave)}
                    className="min-h-11 rounded-xl border border-slate-300 px-3 text-xs font-semibold hover:bg-slate-50"
                  >
                    Selos
                  </button>
                  {whatsapp && (
                    <a
                      href={`https://wa.me/${whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp direto de ${barbearia.nome}`}
                      className="flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                    </a>
                  )}
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
