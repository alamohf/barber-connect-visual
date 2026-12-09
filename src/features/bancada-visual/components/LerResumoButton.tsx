import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { SUMMARY_COLORS as C } from '../theme';

interface Props {
  texto: string;
  className?: string;
}

/** Lê o resumo em voz alta (Web Speech API). Não aparece se o navegador não suportar. */
export function LerResumoButton({ texto, className }: Props) {
  const suportado = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [falando, setFalando] = useState(false);

  // Para a leitura ao sair da tela.
  useEffect(() => () => { if (suportado) window.speechSynthesis?.cancel(); }, [suportado]);

  if (!suportado) return null;

  const alternar = () => {
    const synth = window.speechSynthesis;
    if (falando) {
      synth.cancel();
      setFalando(false);
      return;
    }
    synth.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR';
    fala.rate = 0.95;
    fala.onend = () => setFalando(false);
    fala.onerror = () => setFalando(false);
    setFalando(true);
    synth.speak(fala);
  };

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={falando}
      className={className}
      style={{ color: C.text, border: `2px solid ${C.text}`, backgroundColor: C.bg }}
    >
      {falando ? <Square className="w-5 h-5 shrink-0" aria-hidden /> : <Volume2 className="w-5 h-5 shrink-0" aria-hidden />}
      {falando ? 'Parar leitura' : 'Ler resumo em voz alta'}
    </button>
  );
}
