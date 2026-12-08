import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CustomStylesProvider } from '@/contexts/CustomStylesContext';
import BancadaVisualPage from '../BancadaVisualPage';

describe('fluxo /atendimento-visual', () => {
  it('3 passos → resumo com valor/tempo → confirmar', () => {
    window.scrollTo = () => {};
    render(
      <MemoryRouter><CustomStylesProvider><BancadaVisualPage /></CustomStylesProvider></MemoryRouter>,
    );
    const click = (n: RegExp) => fireEvent.click(screen.getByRole('button', { name: n }));

    click(/^social/i); click(/^alto/i); click(/próximo passo/i);              // passo 1
    click(/^pente 0/i); click(/^marcado/i); click(/próximo passo/i);          // passo 2
    click(/^barba cheia/i); click(/^natural/i); click(/resumo na cadeira/i); // passo 3

    expect(screen.getByTestId('summary-total').textContent).toBe('R$ 100,00');
    expect(screen.getByTestId('summary-time').textContent).toBe('1 h 20 min');
    click(/confirmar corte/i);
    expect(screen.getByText(/corte confirmado/i)).toBeTruthy();
  });

  it('abas permitem pular direto para um passo', () => {
    window.scrollTo = () => {};
    render(
      <MemoryRouter><CustomStylesProvider><BancadaVisualPage /></CustomStylesProvider></MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /3\. barba/i }));
    expect(screen.getByText(/passo 3a/i)).toBeTruthy();
  });

  it('painel "Sua escolha" acompanha as escolhas', () => {
    window.scrollTo = () => {};
    render(
      <MemoryRouter><CustomStylesProvider><BancadaVisualPage /></CustomStylesProvider></MemoryRouter>,
    );
    const painel = () => screen.getByLabelText('Sua escolha').textContent ?? '';
    expect(painel()).toContain('Degradê');
    for (const d of ['topo', 'laterais', 'pezinho', 'barba']) {
      expect(screen.getByTestId(`detalhe-${d}`).querySelector('svg')).not.toBeNull();
    }
    expect(painel()).toContain('TopoMédio');
    fireEvent.click(screen.getByRole('button', { name: /^social/i }));
    fireEvent.click(screen.getByRole('button', { name: /^alto/i }));
    expect(screen.getByTestId('detalhe-topo').textContent).toContain('Alto');
    expect(painel()).toContain('Social');
    expect(painel()).toContain('TopoAlto');
    fireEvent.click(screen.getByRole('button', { name: /próximo passo/i }));
    fireEvent.click(screen.getByRole('button', { name: /^pente 3/i }));
    expect(screen.getByAltText(/perfil do corte social/i).getAttribute('src')).toContain('social-lateral.jpg');
    expect(painel()).toContain('LateraisPente 3');
    fireEvent.click(screen.getByRole('button', { name: /próximo passo/i }));
    fireEvent.click(screen.getByRole('button', { name: /^barba cheia/i }));
    fireEvent.click(screen.getByRole('button', { name: /^arqueada/i }));
    expect(painel()).toContain('BarbaBarba Cheia');
    expect(painel()).toContain('Sobrancelha');
    expect(screen.getByAltText(/foto da barba barba cheia/i).getAttribute('src')).toContain('barba_completa.jpg');
  });

  it('resumo lê em voz alta quando o navegador suporta', () => {
    window.scrollTo = () => {};
    const speak = vi.fn();
    const cancel = vi.fn();
    class Utt { constructor(public text: string) {} lang = ''; rate = 1; onend: (() => void) | null = null; onerror: (() => void) | null = null; }
    Object.defineProperty(window, 'speechSynthesis', { value: { speak, cancel }, configurable: true });
    (globalThis as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = Utt;

    render(
      <MemoryRouter><CustomStylesProvider><BancadaVisualPage /></CustomStylesProvider></MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /próximo passo/i }));
    fireEvent.click(screen.getByRole('button', { name: /próximo passo/i }));
    fireEvent.click(screen.getByRole('button', { name: /resumo na cadeira/i }));
    fireEvent.click(screen.getByRole('button', { name: /ler resumo em voz alta/i }));

    expect(speak).toHaveBeenCalledTimes(1);
    expect(speak.mock.calls[0][0].text).toContain('Valor total: 50 reais');
    expect(screen.getByRole('button', { name: /parar leitura/i })).toBeTruthy();
    delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis;
  });
});
