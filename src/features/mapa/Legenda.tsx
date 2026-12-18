import { EarOff, Hand, Star } from "lucide-react";

export function Legenda() {
  return (
          <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-blue-700 text-white inline-flex items-center justify-center shrink-0">
                <EarOff className="w-3 h-3" aria-hidden="true" />
              </span>
              <span>Barbeiro Surdo</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-teal-700 text-white inline-flex items-center justify-center shrink-0">
                <Hand className="w-3 h-3" aria-hidden="true" />
              </span>
              <span>Atendimento em Libras</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-5 h-5 rounded-full bg-amber-400 border-2 border-slate-950 text-slate-950 inline-flex items-center justify-center shrink-0">
                <Star className="w-3 h-3 fill-slate-950" aria-hidden="true" />
              </span>
              <span>Plano Pro (Destaque)</span>
            </div>
          </div>
  );
}
