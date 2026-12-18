import { useState } from "react";
import { Calendar, Eye, MapPin, Scissors, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { listarMeusAgendamentos } from "@/infra/meusAgendamentos";

export type ModoSimulacao = "cliente" | "free" | "pro";

const MODOS: { valor: ModoSimulacao; rotulo: string }[] = [
  { valor: "cliente", rotulo: "Modo Cliente" },
  { valor: "free", rotulo: "Barbeiro Free" },
  { valor: "pro", rotulo: "Barbeiro Pro" },
];

interface Props {
  modo: ModoSimulacao;
  onModo: (modo: ModoSimulacao) => void;
}

export function Cabecalho({ modo, onModo }: Props) {
  const [aberto, setAberto] = useState(false);
  const agendamentos = listarMeusAgendamentos();

  return (
    <>
      <div className="border-b border-slate-800 bg-slate-900 text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" aria-hidden />
            Simulação de Perfil (Testes):
          </p>
          <div role="group" aria-label="Modo de visualização" className="grid grid-cols-3 gap-1 rounded-lg bg-slate-800 p-1 sm:flex">
            {MODOS.map(({ valor, rotulo }) => (
              <button
                key={valor}
                type="button"
                aria-pressed={modo === valor}
                onClick={() => onModo(valor)}
                className={`min-h-9 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  modo === valor
                    ? valor === "pro" ? "bg-amber-400 text-slate-950" : "bg-white text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {rotulo}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap font-['Plus_Jakarta_Sans'] text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
            <Scissors className="h-5 w-5 shrink-0 text-amber-600" aria-hidden />
            Barber Connect Visual
          </Link>
          <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
            <Link to="/" aria-current="page" className="border-b-2 border-slate-950 py-2 text-sm font-semibold text-slate-950">
              Mapa Bilateral
            </Link>
            <Link to="/atendimento-visual" className="border-b-2 border-transparent py-2 text-sm font-semibold text-slate-600 hover:text-slate-950">
              Bancada Visual
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => setAberto(true)}
            aria-label={`Agendamentos (${agendamentos.length})`}
            className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Agendamentos</span>
            <span className="font-bold tabular-nums">({agendamentos.length})</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-slate-50 px-3 py-1.5 md:hidden">
          <Link to="/" aria-current="page" className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-slate-900 text-xs font-semibold text-white">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> Mapa &amp; Busca
          </Link>
          <Link to="/atendimento-visual" className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700">
            <Eye className="h-3.5 w-3.5" aria-hidden /> Bancada Visual
          </Link>
        </div>
      </header>

      <Sheet open={aberto} onOpenChange={setAberto}>
        <SheetContent className="z-[1200] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Meus agendamentos</SheetTitle>
            <SheetDescription>Reservas feitas neste aparelho.</SheetDescription>
          </SheetHeader>
          {agendamentos.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">Nenhum agendamento ainda.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {agendamentos.map((a) => (
                <li key={a.id} className="rounded-xl border p-3 text-sm">
                  <p className="font-bold">{a.barbeariaNome}</p>
                  <p>{a.servico} · {a.data.split("-").reverse().join("/")} às {a.horario}</p>
                  <p className="text-muted-foreground">{a.clienteNome}</p>
                </li>
              ))}
            </ul>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
