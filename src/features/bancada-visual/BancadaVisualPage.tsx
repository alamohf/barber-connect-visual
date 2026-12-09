import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Monitor } from "lucide-react";
import { BARBA_OPCOES, calculadoraBancada, fotoBarba } from "./pricing";
import { CORTES_CATALOGO, nomeDoCorte } from "./catalogo";
import { DEFAULT_SELECTION, type BancadaSelection, type StepId } from "./types";
import { StepBarba, StepLaterais, StepTopo } from "./components/Steps";
import { StepTabs } from "./components/StepTabs";
import { BottomBar } from "./components/BottomBar";
import { SuaEscolha } from "./components/SuaEscolha";
import { SummaryHighContrast } from "./components/SummaryHighContrast";

/** Rota /atendimento-visual — 3 passos + resumo. Estado 100% local (sem contexto global, sem localStorage). */
const BancadaVisualPage = () => {
  const navigate = useNavigate();
  const [sel, setSel] = useState<BancadaSelection>(DEFAULT_SELECTION);
  const [step, setStep] = useState<StepId>(1);
  const [resumo, setResumo] = useState(false);
  const [confirmado, setConfirmado] = useState(false);

  const estiloAtual = CORTES_CATALOGO.find((c) => c.id === sel.estiloTopoId);
  // Foto do painel por passo: perfil nas laterais (passo 2) e a barba escolhida (passo 3).
  const barbaAtual = BARBA_OPCOES.find((b) => b.id === sel.barba);
  const fotoDoPasso =
    step === 2
      ? { src: `/images/haircuts/${sel.estiloTopoId}-lateral.jpg`, alt: `Foto de perfil do corte ${estiloAtual?.nome ?? ""}` }
      : step === 3
        ? { src: fotoBarba(sel.barba), alt: `Foto da barba ${barbaAtual?.titulo ?? ""}` }
        : undefined;
  const calculo = useMemo(() => calculadoraBancada.calcular(sel), [sel]);

  const patch = (p: Partial<BancadaSelection>) =>
    setSel((prev) => ({ ...prev, ...p }));
  const go = (fn: () => void) => {
    fn();
    window.scrollTo({ top: 0 });
  };

  if (resumo) {
    return (
      <SummaryHighContrast
        sel={sel}
        calculo={calculo}
        estiloNome={nomeDoCorte(sel.estiloTopoId)}
        confirmado={confirmado}
        onConfirm={() => setConfirmado(true)}
        onKeep={() => setConfirmado(false)}
        onEdit={() =>
          go(() => {
            setResumo(false);
            setStep(1);
          })
        }
        onRestart={() =>
          go(() => {
            setSel(DEFAULT_SELECTION);
            setConfirmado(false);
            setResumo(false);
            setStep(1);
          })
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-28 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Monitor
                className="w-4 h-4 text-amber-600 shrink-0"
                aria-hidden
              />
              <span>Bancada de Atendimento Visual · Uso na Cadeira</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
              Monte o corte passo a passo
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />{" "}
            <span>Voltar ao Início</span>
          </button>
        </div>

        <StepTabs step={step} onSelect={(s) => go(() => setStep(s))} />

        <div className="grid gap-6 lg:grid-cols-[1fr_280px] lg:items-start">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {step === 1 && <StepTopo sel={sel} onChange={patch} />}
            {step === 2 && <StepLaterais sel={sel} onChange={patch} />}
            {step === 3 && <StepBarba sel={sel} onChange={patch} />}
          </div>
          <SuaEscolha
            sel={sel}
            estiloNome={nomeDoCorte(sel.estiloTopoId)}
            foto={estiloAtual?.imagem}
            fotoPasso={fotoDoPasso}
            className="order-first lg:order-none lg:col-start-2 lg:row-start-1 lg:sticky lg:top-6"
          />
        </div>
      </main>

      <BottomBar
        step={step}
        calculo={calculo}
        onBack={() => go(() => setStep((step - 1) as StepId))}
        onNext={() => go(() => setStep((step + 1) as StepId))}
        onResumo={() => go(() => setResumo(true))}
      />
    </div>
  );
};

export default BancadaVisualPage;
