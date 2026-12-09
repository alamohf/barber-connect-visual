import React from 'react';
import type { AcabamentoPezinho, AlturaTopo, BarbaOpcao, PenteLaterais } from '../types';

/** Ícones (SVG) (HaircutVisualGlyph). */
export type EstiloTopo = 'social' | 'degrade' | 'militar' | 'surfista';

interface GlyphProps {
  className?: string;
}

export const EstiloTopoGlyph: React.FC<{ estilo: EstiloTopo } & GlyphProps> = ({
  estilo,
  className = 'w-12 h-12',
}) => {
  switch (estilo) {
    case 'social':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 32c0-10 6-18 14-18s14 8 14 18v10c0 6-6 10-14 10s-14-4-14-10V32z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M17 26c2-9 9-14 17-14 9 0 14 5 14 12-5-3-12-3-18-1-6 2-10 3-13 3z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M22 19c4-2 10-2 16 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'degrade':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 32c0-10 6-18 14-18s14 8 14 18v10c0 6-6 10-14 10s-14-4-14-10V32z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M19 22c3-7 8-10 13-10s10 3 13 10H19z"
            fill="currentColor"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path d="M18 27h28" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M18 33h28" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="2 4" />
        </svg>
      );
    case 'militar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 31c0-10 6-17 14-17s14 7 14 17v11c0 6-6 10-14 10s-14-4-14-10V31z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M19 25c1-7 6-11 13-11s12 4 13 11"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path d="M24 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'surfista':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 33c0-10 6-17 14-17s14 7 14 17v9c0 6-6 10-14 10s-14-4-14-10v-9z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M14 27c2-9 9-16 18-16 9 0 17 6 18 16-4-3-8-2-11 0-3-3-7-3-11 0-4-3-9-3-14 0z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const AlturaTopoGlyph: React.FC<{ altura: AlturaTopo } & GlyphProps> = ({
  altura,
  className = 'w-10 h-10',
}) => {
  const barHeight = altura === 'baixo' ? 6 : altura === 'medio' ? 12 : 19;
  const yPos = 34 - barHeight;
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="34" width="32" height="5" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
      <rect
        x="13"
        y={yPos}
        width="22"
        height={barHeight}
        rx="3"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
};

export const PenteGlyph: React.FC<{ pente: PenteLaterais } & GlyphProps> = ({
  pente,
  className = 'w-11 h-11',
}) => {
  const teethCount = pente === 'pente0' ? 0 : pente === 'pente1' ? 3 : pente === 'pente2' ? 4 : 5;
  const label = pente === 'pente0' ? '0' : pente === 'pente1' ? '1' : pente === 'pente2' ? '2' : '3';

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="12" y="18" width="24" height="22" rx="4" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 18l3-7h18l3 7" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      {Array.from({ length: teethCount }).map((_, idx) => {
        const x = 16 + idx * (16 / Math.max(teethCount - 1, 1));
        return (
          <line
            key={idx}
            x1={x}
            y1="6"
            x2={x}
            y2="11"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {label}
      </text>
    </svg>
  );
};

export const PezinhoGlyph: React.FC<{ acabamento: AcabamentoPezinho } & GlyphProps> = ({
  acabamento,
  className = 'w-10 h-10',
}) => {
  if (acabamento === 'natural') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M12 12v14c0 7 6 11 12 11s12-4 12-11V12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 28c4 3 12 3 16 0" stroke="currentColor" strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
      </svg>
    );
  }
  if (acabamento === 'marcado') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M12 12v22h24V12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="miter" />
        <path d="M16 28h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M12 12v18l12 6 12-6V12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 24h18" stroke="currentColor" strokeWidth="2" strokeDasharray="2 3" />
      <path d="M17 29h14" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" strokeDasharray="2 3" />
    </svg>
  );
};

const BARBA_DESENHO: Record<BarbaOpcao, 'sem_barba' | 'aparar' | 'barba_completa'> = {
  sem_barba: 'sem_barba',
  por_fazer: 'aparar',
  cavanhaque: 'aparar',
  desenhada: 'aparar',
  degrade: 'barba_completa',
  barba_completa: 'barba_completa',
};

export const BarbaGlyph: React.FC<{ opcao: BarbaOpcao | 'sobrancelha' } & GlyphProps> = ({
  opcao: opcaoEscolhida,
  className = 'w-11 h-11',
}) => {
  const opcao = opcaoEscolhida === 'sobrancelha' ? opcaoEscolhida : BARBA_DESENHO[opcaoEscolhida];
  if (opcao === 'sem_barba') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M14 14v12c0 7 4.5 12 10 12s10-5 10-12V14" stroke="currentColor" strokeWidth="2.4" />
        <path d="M20 27h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (opcao === 'aparar') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M14 14v12c0 7 4.5 12 10 12s10-5 10-12V14" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M15 26c0 6 4 11 9 11s9-5 9-11v-2h-4l-1.5 3h-7L19 24h-4v2z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }
  if (opcao === 'barba_completa') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M14 14v12c0 8 4.5 14 10 14s10-6 10-14V14" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M14 23c0 9 4.5 17 10 17s10-8 10-17l-4 1-2 3h-8l-2-3-4-1z"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M10 22c4-5 10-6 15-4" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M38 22c-4-5-10-6-15-4" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="17" cy="29" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="31" cy="29" r="3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
};
