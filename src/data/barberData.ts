import { HaircutStyle, BeardStyle } from '@/types/barber';
import teste from '@/images/teste.jpeg';
import teste2 from '@/images/teste2.jpeg';

export const haircutStyles: HaircutStyle[] = [
  {
    id: 'fade',
    name: 'Degradê',
    icon: 'TrendingDown',
    description: 'Corte com transição suave',
  },
  {
    id: 'social',
    name: 'Social',
    icon: 'User',
    description: 'Corte clássico e elegante',
  },
  {
    id: 'undercut',
    name: 'Undercut',
    icon: 'Layers',
    description: 'Laterais raspadas, topo longo',
  },
  {
    id: 'buzz',
    name: 'Máquina Zero',
    icon: 'Zap',
    description: 'Corte rente uniforme',
  },
  {
    id: 'pompadour',
    name: 'Pompadour',
    icon: 'Crown',
    description: 'Volume no topo',
  },
  {
    id: 'crew',
    name: 'Crew Cut',
    icon: 'Shield',
    description: 'Corte militar moderno',
  },
];

export const beardStyles: BeardStyle[] = [
  {
    id: 'full',
    name: 'Barba Cheia',
    icon: 'Square',
    description: 'Barba completa e volumosa',
  },
  {
    id: 'designed',
    name: 'Desenhada',
    icon: 'PenTool',
    description: 'Contornos bem definidos',
  },
  {
    id: 'goatee',
    name: 'Cavanhaque',
    icon: 'Triangle',
    description: 'Apenas queixo e bigode',
  },
  {
    id: 'fade-beard',
    name: 'Degradê',
    icon: 'TrendingDown',
    description: 'Transição suave do cabelo',
  },
  {
    id: 'stubble',
    name: 'Por Fazer',
    icon: 'Minus',
    description: 'Barba curta e rente',
  },
  {
    id: 'clean',
    name: 'Limpa',
    icon: 'Sparkles',
    description: 'Rosto completamente liso',
  },
];

export const cuttingMethods = [
  { id: 'scissors', label: 'Tesoura', icon: 'Scissors', backgroundImage: teste },
  { id: 'machine', label: 'Máquina', icon: 'Zap', backgroundImage: teste2},
] as const;

export const machineHeights = [
  { id: '1cm', label: '1 cm', icon: 'Ruler' },
  { id: '2cm', label: '2 cm', icon: 'Ruler' },
  { id: '3cm', label: '3 cm', icon: 'Ruler' },
] as const;

export const sideStyles = [
  { id: 'fade', label: 'Degradê', icon: 'TrendingDown' },
  { id: 'straight', label: 'Reto', icon: 'Minus' },
  { id: 'razor', label: 'Navalhado', icon: 'Slash' },
] as const;

export const finishStyles = [
  { id: 'natural', label: 'Natural', icon: 'Leaf' },
  { id: 'defined', label: 'Marcado', icon: 'Target' },
] as const;

export const beardHeights = [
  { id: 'short', label: 'Curta', icon: 'Minus' },
  { id: 'medium', label: 'Média', icon: 'Equal' },
  { id: 'long', label: 'Longa', icon: 'Menu' },
] as const;

export const beardContours = [
  { id: 'natural', label: 'Natural', icon: 'Leaf' },
  { id: 'defined', label: 'Marcado', icon: 'Target' },
] as const;