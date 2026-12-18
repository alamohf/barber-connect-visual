import { useState } from "react";
import { Calendar, Eye, LogIn, MapPin, Scissors, ShieldCheck, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { AgendamentosDrawer } from "./AgendamentosDrawer";
import { useSimulacao } from "./simulacao";
import { useMeusAgendamentos } from "./useMeusAgendamentos";

export function TopNavigation({ onAbrirLogin }: { onAbrirLogin: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { modo, mudarModo } = useSimulacao();
  const total = useMeusAgendamentos().length;
  const [aberto, setAberto] = useState(false);
  const noMapa = pathname === "/" || pathname === "/mapa";
  const naBancada = pathname === "/atendimento-visual";

  return (
    <>
      {/* Barra superior discreta de simulação de perfil (para testes rápidos) */}
      <div className="bg-slate-900 text-slate-100 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="font-medium">Modo de Visualização:</span>
          </div>

          <div
            role="group"
            aria-label="Modo de visualização"
            className="grid grid-cols-3 sm:flex items-center gap-1 bg-slate-800 p-1 rounded-lg w-full sm:w-auto"
          >
            <button
              type="button"
              onClick={() => mudarModo('cliente')}
              className={`min-h-[36px] px-2 sm:px-3 py-1 rounded-md text-xs font-medium transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                modo === 'cliente'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5 hidden sm:inline shrink-0" aria-hidden="true" />
              <span>Cliente</span>
            </button>

            <button
              type="button"
              onClick={() => mudarModo('free')}
              className={`min-h-[36px] px-2 sm:px-3 py-1 rounded-md text-xs font-medium transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                modo === 'free'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 hidden sm:inline shrink-0" aria-hidden="true" />
              <span>Barbeiro Free</span>
            </button>

            <button
              type="button"
              onClick={() => mudarModo('pro')}
              className={`min-h-[36px] px-2 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                modo === 'pro'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-amber-300 hover:text-amber-200'
              }`}
            >
              <span>Barbeiro Pro</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cabeçalho principal compacto e fixo */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-950 whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
          >
            <Scissors className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Barber Connect Visual</span>
          </button>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('/')}
              className={`min-h-[40px] px-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                noMapa
                  ? 'text-slate-950 border-slate-950'
                  : 'text-slate-600 border-transparent hover:text-slate-950'
              }`}
            >
              Mapa Bilateral
            </button>
            <button
              type="button"
              onClick={() => navigate('/atendimento-visual')}
              className={`min-h-[40px] px-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                naBancada
                  ? 'text-slate-950 border-slate-950'
                  : 'text-slate-600 border-transparent hover:text-slate-950'
              }`}
            >
              Bancada Visual
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onAbrirLogin}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-950 text-white hover:bg-slate-800 text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <LogIn className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Login Barbeiro</span>
            </button>

            <button
              type="button"
              onClick={() => setAberto(true)}
              aria-label={`Agendamentos (${total})`}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Calendar className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Agendamentos</span>
              <span className="font-mono tabular-nums font-bold text-slate-950">
                ({total})
              </span>
            </button>
          </div>
        </div>

        {/* Navegação rápida mobile (<= md) dentro do header compacto */}
        <div className="md:hidden border-t border-slate-100 bg-slate-50 px-3 py-1.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              noMapa
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Mapa & Busca</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/atendimento-visual')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              naBancada
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Bancada Visual</span>
          </button>
        </div>
      </header>

      <AgendamentosDrawer open={aberto} onClose={() => setAberto(false)} />
    </>
  );
}
