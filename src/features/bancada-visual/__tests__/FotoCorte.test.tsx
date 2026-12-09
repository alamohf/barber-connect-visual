import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FotoCorte } from '../components/FotoCorte';

describe('FotoCorte', () => {
  it('mostra a foto quando existe', () => {
    render(<FotoCorte src="/images/haircuts/fade.jpg" alt="Foto do corte Degradê" fallback={<span>ICONE</span>} />);
    expect(screen.getByRole('img', { name: /degradê/i })).toBeTruthy();
    expect(screen.queryByText('ICONE')).toBeNull();
  });
  it('troca pelo ícone quando a foto não carrega', () => {
    render(<FotoCorte src="/images/haircuts/nao-existe.jpg" alt="Foto" fallback={<span>ICONE</span>} />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('ICONE')).toBeTruthy();
    expect(screen.queryByRole('img')).toBeNull();
  });
  it('sem src mostra direto o ícone', () => {
    render(<FotoCorte alt="Foto" fallback={<span>ICONE</span>} />);
    expect(screen.getByText('ICONE')).toBeTruthy();
  });
});
