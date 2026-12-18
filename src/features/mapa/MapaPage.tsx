import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ArrowUpDown, Crosshair, EarOff, Hand, MapPin, MessageCircle, Monitor, Scissors, Star } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Circle, MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import { podeExibirWhatsapp, type Coordenadas, type FiltrosBusca, type RaioKm } from "@/domain";
import { BarbeariaModal } from "@/components/v2/BarbeariaModal";
import { useSimulacao } from "@/components/v2/simulacao";
import { useAssinatura } from "@/contexts/AssinaturaContext";
import { barbeariaRepository } from "@/infra";
import { Legenda } from "./Legenda";
import { ESTILOS_PIN, ICONE_USUARIO, ehPro, iconeDoPin, tipoDoPin } from "./pins";
import { LOCALIZACAO_PADRAO, useLocalizacao } from "./useLocalizacao";

const RAIOS: RaioKm[] = [5, 10, 20];
const ZOOM_POR_RAIO: Record<RaioKm, number> = { 5: 13, 10: 12, 20: 11 };

/** Os dados do MVP são de Mossoró: longe da cidade, a busca parte do centro para não vir vazia. */
const LIMITE_REGIAO_KM = 25;

function distanciaDoCentroKm({ lat, lng }: Coordenadas): number {
  const porGrau = 111.2;
  return Math.hypot((lat - LOCALIZACAO_PADRAO.lat) * porGrau, (lng - LOCALIZACAO_PADRAO.lng) * porGrau);
}

const km = (valor: number) => `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function ControleDoMapa({ origem, raioKm }: { origem: Coordenadas; raioKm: RaioKm }) {
  const map = useMap();
  useEffect(() => {
    map.setView([origem.lat, origem.lng], ZOOM_POR_RAIO[raioKm]);
  }, [map, origem.lat, origem.lng, raioKm]);
  return null;
}

export default function MapaPage() {
  const navigate = useNavigate();
  const [parametros] = useSearchParams();
  const { estado: localizacao, solicitar } = useLocalizacao();
  const { planosSimulados } = useAssinatura();
  const { modo, exemplo } = useSimulacao();
  const [filtros, setFiltros] = useState<Omit<FiltrosBusca, "origem">>({ raioKm: 10 });
  const [soDistancia, setSoDistancia] = useState(false);
  const [usarCentro, setUsarCentro] = useState(false);
  // "/?barbearia=ID" abre a janela da barbearia (links antigos de perfil e agendamento).
  const doEndereco = parametros.get("barbearia");
  const [selecionado, setSelecionado] = useState<string | undefined>(doEndereco ? `barbearia-${doEndereco}` : undefined);

  const gps = localizacao.status === "usuario" ? localizacao.coords : undefined;
  const naRegiao = !!gps && distanciaDoCentroKm(gps) <= LIMITE_REGIAO_KM;
  const usandoGps = naRegiao && !usarCentro;
  const origem = usandoGps && gps ? gps : LOCALIZACAO_PADRAO;

  let rotuloLocal = "Centro de Mossoró/RN (Referência)";
  if (usandoGps) rotuloLocal = "GPS ativo (Mossoró/RN)";
  else if (gps && !naRegiao) rotuloLocal = "Mossoró/RN (Base regional para testes)";
  else if (localizacao.status === "fallback") rotuloLocal = "Centro de Mossoró/RN (Fallback automático)";

  const busca = useQuery({
    queryKey: ["mapa", "proximas", origem, filtros],
    queryFn: () => barbeariaRepository.buscarProximas({ ...filtros, origem }),
    placeholderData: keepPreviousData,
  });

  const itens = (busca.data ?? [])
    .map((e) => (e.tipo === "barbearia" ? { ...e, plano: planosSimulados[e.id] ?? e.plano } : e))
    .sort((a, b) => (soDistancia ? 0 : Number(ehPro(b)) - Number(ehPro(a))) || a.distanciaKm - b.distanciaKm);

  // O `id` só é único dentro de cada tabela. Se um filtro remove o item, a janela fecha junto.
  const marcado = itens.find((e) => `${e.tipo}-${e.id}` === selecionado);
  const aberta = marcado?.tipo === "barbearia" ? marcado : undefined;
  const abrir = (chave: string) => setSelecionado(chave);

  const toggleFilter = (chave: "apenasBarbeiroSurdo" | "apenasLibras" | "apenasBancadaVisual") =>
    setFiltros((prev) => ({ ...prev, [chave]: !prev[chave] }));

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Cabeçalho editorial bilateral */}
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Barbearias Inclusivas &amp; Barbeiros Surdos perto de você
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Conectando clientes surdos ao atendimento em Libras e clientes ouvintes a barbeiros surdos com Bancada Visual na cadeira.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
            <span>{rotuloLocal}</span>
          </span>
          <button
            type="button"
            onClick={() => { setUsarCentro(false); solicitar(); }}
            className="min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Usar GPS</span>
          </button>
          <button
            type="button"
            onClick={() => setUsarCentro(true)}
            className="min-h-[36px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold cursor-pointer transition-colors"
          >
            Mossoró/RN
          </button>
        </div>
      </section>

      {/* Banner contextual do modo de simulação para testes rápidos */}
      {modo !== 'cliente' && exemplo && (
        <section
          aria-label="Contexto do modo de simulação"
          className={`p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
            modo === 'pro'
              ? 'bg-amber-50 border-amber-300 text-slate-950'
              : 'bg-slate-100 border-slate-300 text-slate-900'
          }`}
        >
          <div className="text-xs sm:text-sm">
            {modo === 'free' ? (
              <p>
                <strong className="font-bold">Visão Barbeiro Free ({exemplo.nome}):</strong> seu perfil aparece no mapa após os estabelecimentos Pro, sem link direto de WhatsApp e com Bancada Visual bloqueada.
              </p>
            ) : (
              <p>
                <strong className="font-bold">Visão Barbeiro Pro ativa ({exemplo.nome}):</strong> seu perfil aparece com prioridade e selo Destaque no mapa, link de WhatsApp liberado e Bancada Visual completa na cadeira.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate(`/atendimento-visual?barbearia=${encodeURIComponent(exemplo.id)}`)}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {modo === 'free' ? 'Testar Bloqueio da Bancada' : 'Abrir Bancada Visual'}
          </button>
        </section>
      )}

      {/* Barra de Filtros e Raio */}
      <section
        aria-label="Filtros de busca e distância"
        className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Raio de distância */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 mr-1">Raio:</span>
            <div
              role="group"
              aria-label="Selecionar raio de distância"
              className="inline-flex items-center p-1 bg-slate-100 rounded-xl gap-1"
            >
              {RAIOS.map((raio) => (
                <button
                  key={raio}
                  type="button"
                  onClick={() => setFiltros((prev) => ({ ...prev, raioKm: raio }))}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold font-mono tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    filtros.raioKm === raio
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {raio} km
                </button>
              ))}
            </div>
          </div>

          {/* Botão rápido de ordenação */}
          <button
            type="button"
            onClick={() => setSoDistancia((v) => !v)}
            aria-pressed={soDistancia}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              soDistancia
                ? 'bg-slate-950 text-white border-slate-950'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <ArrowUpDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ordenar só por distância</span>
          </button>
        </div>

        {/* Toggles de acessibilidade e recurso */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => toggleFilter('apenasBarbeiroSurdo')}
            aria-pressed={filtros.apenasBarbeiroSurdo}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasBarbeiroSurdo
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <EarOff className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Barbeiro Surdo</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFilter('apenasLibras')}
            aria-pressed={filtros.apenasLibras}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasLibras
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Atendimento em Libras</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFilter('apenasBancadaVisual')}
            aria-pressed={filtros.apenasBancadaVisual}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              filtros.apenasBancadaVisual
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Apenas Bancada Visual</span>
          </button>
        </div>
      </section>

      {/* Grid Principal: Mapa + Lista Ordenada */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Coluna do Mapa */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="relative isolate w-full h-[300px] sm:h-[380px] lg:h-[560px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            {/* `center` só vale na montagem; a `key` recria o mapa quando a origem muda. */}
            <MapContainer
              key={`${origem.lat},${origem.lng}`}
              center={[origem.lat, origem.lng]}
              zoom={ZOOM_POR_RAIO[filtros.raioKm]}
              className="h-full w-full"
              aria-label="Mapa interativo de barbearias inclusivas e barbeiros surdos"
            >
              <ControleDoMapa origem={origem} raioKm={filtros.raioKm} />
              <Circle
                center={[origem.lat, origem.lng]}
                radius={filtros.raioKm * 1000}
                interactive={false}
                pathOptions={{ color: "#0F172A", weight: 1.5, opacity: 0.45, fillColor: "#0F172A", fillOpacity: 0.04, dashArray: "6 6" }}
              />
              <TileLayer
                attribution="&copy; OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                maxZoom={19}
              />
              <Marker position={[origem.lat, origem.lng]} icon={ICONE_USUARIO} zIndexOffset={100}>
                <Tooltip direction="top">Sua localização de busca</Tooltip>
              </Marker>
              {itens.map((e) => {
                const chave = `${e.tipo}-${e.id}`;
                const pro = ehPro(e);
                const marcado = selecionado === chave;
                return (
                  <Marker
                    key={chave}
                    position={[e.localizacao.lat, e.localizacao.lng]}
                    icon={iconeDoPin(tipoDoPin(e), pro, marcado)}
                    title={`${e.nome} (${ESTILOS_PIN[tipoDoPin(e)].rotulo}${pro ? ", Pro" : ""})`}
                    zIndexOffset={marcado ? 1000 : pro ? 500 : 200}
                    eventHandlers={{ click: () => abrir(chave) }}
                  />
                );
              })}
            </MapContainer>
          </div>

          <Legenda />
        </div>

        {/* Coluna da Lista de Resultados */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="font-display text-base font-bold text-slate-950">
              Resultados ({itens.length})
            </h2>
            <span className="text-xs font-medium text-slate-600">
              {soDistancia
                ? 'Ordem: Menor distância'
                : 'Ordem: Pro primeiro + distância'}
            </span>
          </div>

          {itens.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
              <Scissors className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-900">
                Nenhuma barbearia encontrada com esses filtros no raio de {filtros.raioKm} km.
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Experimente aumentar o raio para 10 km ou 20 km, ou limpar um dos filtros acima.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {itens.map((item) => {
                const chave = `${item.tipo}-${item.id}`;
                const barbearia = item.tipo === "barbearia" ? item : undefined;
                const isPro = ehPro(item);
                const isSelected = chave === selecionado;
                const precos = barbearia?.servicos.map((s) => s.preco) ?? [];
                const numero = barbearia && podeExibirWhatsapp(barbearia.plano) ? barbearia.whatsapp?.replace(/\D/g, "") : undefined;

                return (
                  <li key={chave}>
                    <article
                      className={`rounded-2xl border p-4 transition-colors bg-white ${
                        isSelected
                          ? 'border-slate-950 ring-2 ring-slate-950/10'
                          : isPro
                          ? 'border-amber-300'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          {isPro && (
                            <div className="flex items-center gap-1 text-xs font-bold text-amber-800 mb-0.5">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600 shrink-0" aria-hidden="true" />
                              <span>Destaque</span>
                            </div>
                          )}
                          <h3 className="font-display text-base font-bold text-slate-950 leading-snug">
                            {item.nome}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {barbearia ? `${barbearia.endereco} · ${barbearia.bairro}` : "Profissional autônomo"}
                          </p>
                        </div>

                        <span className="font-mono tabular-nums text-xs font-bold text-slate-950 bg-slate-100 px-2.5 py-1 rounded-lg shrink-0">
                          {km(item.distanciaKm)}
                        </span>
                      </div>

                      {/* Metadados limpos em texto sem cápsulas excessivas */}
                      {barbearia && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-700">
                          {precos.length > 0 && (
                            <span className="font-mono tabular-nums font-semibold text-slate-900">
                              A partir de {reais(Math.min(...precos))}
                            </span>
                          )}
                          {precos.length > 0 && barbearia.avaliacao != null && <span aria-hidden="true">·</span>}
                          {barbearia.avaliacao != null && (
                            <span className="font-mono tabular-nums">★ {barbearia.avaliacao.toFixed(1).replace('.', ',')}</span>
                          )}
                        </div>
                      )}

                      {/* Indicadores de acessibilidade com ícone + texto */}
                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                        {item.tipo === "profissional" && item.isDeafProfessional && (
                          <span className="inline-flex items-center gap-1 text-blue-800">
                            <EarOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Barbeiro Surdo</span>
                          </span>
                        )}
                        {barbearia?.librasSupport && (
                          <span className="inline-flex items-center gap-1 text-teal-800">
                            <Hand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Libras</span>
                          </span>
                        )}
                        {barbearia?.visualMenuActive && (
                          <span className="inline-flex items-center gap-1 text-slate-800">
                            <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Bancada Visual</span>
                          </span>
                        )}
                      </div>

                      {barbearia && (
                      <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => abrir(chave)}
                          className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                        >
                          Ver Perfil e Agendar
                        </button>

                        {numero && (
                          <a
                            href={`https://wa.me/${numero}?text=${encodeURIComponent(
                              `Olá! Encontrei a ${barbearia.nome} no Barber Connect Visual.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp direto de ${barbearia.nome}`}
                            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                      )}
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
      {aberta && (
        <BarbeariaModal
          key={aberta.id}
          item={aberta}
          onClose={() => setSelecionado(undefined)}
          onAbrirBancadaVisual={() => navigate(`/atendimento-visual?barbearia=${encodeURIComponent(aberta.id)}`)}
        />
      )}
    </main>
  );
}
