// Tipos para o app de barbearia

export type ServiceType = 'hair' | 'beard' | 'both';

export interface HaircutStyle {
  id: string;
  name: string;
  icon: string; // Nome do ícone Lucide
  description?: string;
}

export interface BeardStyle {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export type CuttingMethod = 'scissors' | 'machine';
export type MachineHeight = '1cm' | '2cm' | '3cm';
export type SideStyle = 'fade' | 'straight' | 'razor';
export type FinishStyle = 'natural' | 'defined';
export type BeardHeight = 'short' | 'medium' | 'long';
export type BeardContour = 'natural' | 'defined';

export interface HaircutDetails {
  method: CuttingMethod | null;
  machineHeight: MachineHeight | null;
  sideStyle: SideStyle | null;
  finish: FinishStyle | null;
}

export interface BeardDetails {
  height: BeardHeight | null;
  contour: BeardContour | null;
}

export interface Selection {
  serviceType: ServiceType | null;
  haircutStyle: HaircutStyle | null;
  haircutDetails: HaircutDetails;
  beardStyle: BeardStyle | null;
  beardDetails: BeardDetails;
}

export const initialSelection: Selection = {
  serviceType: null,
  haircutStyle: null,
  haircutDetails: {
    method: null,
    machineHeight: null,
    sideStyle: null,
    finish: null,
  },
  beardStyle: null,
  beardDetails: {
    height: null,
    contour: null,
  },
};