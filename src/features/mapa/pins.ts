import L from "leaflet";
import { EarOff, Hand, Scissors, Star, type LucideIcon } from "lucide-react";
import type { Estabelecimento } from "@/domain";

export type TipoPin = "barbeiro-surdo" | "barbearia-libras" | "barbearia" | "profissional";

interface EstiloPin {
  rotulo: string;
  Icone: LucideIcon;
  /** Cor e forma mudam juntas: o tipo não pode depender só da cor. */
  classes: string;
}

export const ESTILOS_PIN: Record<TipoPin, EstiloPin> = {
  "barbeiro-surdo": { rotulo: "Barbeiro Surdo", Icone: EarOff, classes: "rounded-full bg-blue-700" },
  "barbearia-libras": { rotulo: "Barbearia Inclusiva / Libras", Icone: Hand, classes: "rounded-[6px] bg-teal-700" },
  barbearia: { rotulo: "Outra barbearia", Icone: Scissors, classes: "rounded-[6px] bg-slate-600" },
  profissional: { rotulo: "Outro profissional", Icone: Scissors, classes: "rounded-full bg-slate-600" },
};

export function tipoDoPin(e: Estabelecimento): TipoPin {
  if (e.isDeafProfessional) return "barbeiro-surdo";
  if (e.tipo === "profissional") return "profissional";
  return e.librasSupport ? "barbearia-libras" : "barbearia";
}

export const ehPro = (e: Estabelecimento): boolean => e.tipo === "barbearia" && e.plano === "pro";

const COR: Record<TipoPin, string> = {
  "barbeiro-surdo": "#1D4ED8",
  "barbearia-libras": "#0F766E",
  barbearia: "#334155",
  profissional: "#334155",
};

const OUVIDO = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/></svg>`;
const MAO = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`;
const TESOURA = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>`;
// A mão significa Libras: estabelecimento sem Libras leva a tesoura.
const GLIFO: Record<TipoPin, string> = { "barbeiro-surdo": OUVIDO, "barbearia-libras": MAO, barbearia: TESOURA, profissional: TESOURA };

const SELO_PRO = `<span style="position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:9999px;background:#FACC15;border:2px solid #09090B;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 4px rgba(0,0,0,0.25);"><svg width="10" height="10" viewBox="0 0 24 24" fill="#09090B" stroke="#09090B" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>`;

const cache = new Map<string, L.DivIcon>();

export function iconeDoPin(tipo: TipoPin, pro: boolean, selecionado = false): L.DivIcon {
  const chave = `${tipo}:${pro}:${selecionado}`;
  const existente = cache.get(chave);
  if (existente) return existente;

  const fundo = COR[tipo];
  const borda = pro ? "3px solid #FACC15" : "2.5px solid #FFFFFF";
  const escala = selecionado ? "scale-125 ring-4 ring-slate-900/25" : "hover:scale-110";
  const icone = L.divIcon({
    className: "barber-custom-pin",
    html: `<div data-pin="${tipo}" data-pro="${pro}" class="relative flex flex-col items-center transition-transform duration-150 ${escala}" style="width:40px;height:48px;"><div style="position:relative;width:36px;height:36px;border-radius:9999px;background:${fundo};border:${borda};display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(15,23,42,0.3);">${GLIFO[tipo]}${pro ? SELO_PRO : ""}</div><div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:8px solid ${pro ? "#FACC15" : fundo};margin-top:-2px;"></div></div>`,
    iconSize: [40, 48],
    iconAnchor: [20, 46],
    popupAnchor: [0, -44],
  });
  cache.set(chave, icone);
  return icone;
}

export const ICONE_USUARIO = L.divIcon({
  className: "barber-custom-pin",
  html: `<div style="width:20px;height:20px;border-radius:9999px;background:#0F172A;border:3px solid #FFFFFF;box-shadow:0 0 0 4px rgba(15,23,42,0.2);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});
