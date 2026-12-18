import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Crosshair, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Circle, CircleMarker, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import type { Coordenadas, RaioKm } from "@/domain";
import { useAssinatura } from "@/contexts/AssinaturaContext";
import { barbeariaRepository } from "@/infra";
import { AvisoLocalizacao } from "./AvisoLocalizacao";
import { Cabecalho, type ModoSimulacao } from "./Cabecalho";
import { CardPerfil } from "./CardPerfil";
import { Filtros, type FiltrosMapa } from "./Filtros";
import { Legenda } from "./Legenda";
import { ListaResultados } from "./ListaResultados";
import { ESTILOS_PIN, ehPro, iconeDoPin, tipoDoPin } from "./pins";
import { LOCALIZACAO_PADRAO, useLocalizacao } from "./useLocalizacao";

const ZOOM_POR_RAIO: Record<RaioKm, number> = { 5: 13, 10: 12, 20: 11 };

/** Os dados do MVP são de Mossoró: longe da cidade, a busca parte do centro para não vir vazia. */
const LIMITE_REGIAO_KM = 25;

function distanciaDoCentroKm({ lat, lng }: Coordenadas): number {
  const porGrau = 111.2;
  return Math.hypot((lat - LOCALIZACAO_PADRAO.lat) * porGrau, (lng - LOCALIZACAO_PADRAO.lng) * porGrau);
}

function ControleDoMapa({ origem, raioKm, onCliqueFora }: {
  origem: Coordenadas;
  raioKm: RaioKm;
  onCliqueFora: () => void;
}) {
  const map = useMap();
  useMapEvents({ click: onCliqueFora });
  useEffect(() => {
    map.setView([origem.lat, origem.lng], ZOOM_POR_RAIO[raioKm]);
  }, [map, origem.lat, origem.lng, raioKm]);
  return null;
}

export default function MapaPage() {
  const { estado: localizacao, solicitar } = useLocalizacao();
  const { planosSimulados, atualizarPlano } = useAssinatura();
  const [filtros, setFiltros] = useState<FiltrosMapa>({ raioKm: 10 });
  const [soDistancia, setSoDistancia] = useState(false);
  const [usarCentro, setUsarCentro] = useState(false);
  const [modo, setModo] = useState<ModoSimulacao>("cliente");
  const [selecionado, setSelecionado] = useState<string>();

  const gps = localizacao.status === "usuario" ? localizacao.coords : undefined;
  const naRegiao = !!gps && distanciaDoCentroKm(gps) <= LIMITE_REGIAO_KM;
  const usandoGps = naRegiao && !usarCentro;
  const origem = usandoGps && gps ? gps : LOCALIZACAO_PADRAO;

  let rotuloLocal = "Centro de Mossoró/RN";
  if (usandoGps) rotuloLocal = "GPS ativo (Mossoró/RN)";
  else if (localizacao.status === "carregando") rotuloLocal = "Obtendo sua localização...";
  else if (gps && !naRegiao) rotuloLocal = "Mossoró/RN (você está fora da região atendida)";

  const busca = useQuery({
    queryKey: ["mapa", "proximas", origem, filtros],
    queryFn: () => barbeariaRepository.buscarProximas({ ...filtros, origem }),
    placeholderData: keepPreviousData,
  });

  // Barbearia usada pela simulação de perfil: a primeira Free em ordem alfabética.
  const exemplo = useQuery({
    queryKey: ["mapa", "exemplo-simulacao"],
    queryFn: async () => {
      const todas = await barbeariaRepository.buscarProximas({ origem: LOCALIZACAO_PADRAO, raioKm: 20 });
      const free = todas.filter((e) => e.tipo === "barbearia" && e.plano === "free");
      return free.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))[0] ?? null;
    },
  }).data;

  const itens = (busca.data ?? [])
    .map((e) => (e.tipo === "barbearia" ? { ...e, plano: planosSimulados[e.id] ?? e.plano } : e))
    .sort((a, b) => (soDistancia ? 0 : Number(ehPro(b)) - Number(ehPro(a))) || a.distanciaKm - b.distanciaKm);

  // O `id` só é único dentro de cada tabela. Se um filtro remove o item, o card fecha junto.
  const itemSelecionado = itens.find((e) => `${e.tipo}-${e.id}` === selecionado);

  function mudarModo(novo: ModoSimulacao) {
    setModo(novo);
    if (exemplo) atualizarPlano(exemplo.id, novo === "pro" ? "pro" : "free");
  }

  const botaoLocal = "flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 font-semibold text-slate-900 hover:bg-slate-50";

  return (
    <div className="min-h-screen bg-slate-50 font-['DM_Sans'] text-slate-900">
      <Cabecalho modo={modo} onModo={mudarModo} />

      <main className="mx-auto max-w-7xl space-y-5 px-3 py-5 sm:px-6 sm:py-8">
        <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-balance font-['Plus_Jakarta_Sans'] text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Barbearias Inclusivas &amp; Barbeiros Surdos perto de você
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Conectando clientes surdos ao atendimento em Libras e clientes ouvintes a barbeiros surdos com Bancada Visual na cadeira.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
              {rotuloLocal}
            </span>
            <button type="button" className={botaoLocal} onClick={() => { setUsarCentro(false); solicitar(); }}>
              <Crosshair className="h-3.5 w-3.5" aria-hidden /> Usar GPS
            </button>
            <button type="button" className={botaoLocal} onClick={() => setUsarCentro(true)}>
              Mossoró/RN
            </button>
          </div>
        </section>

        <div role="status" className="overflow-hidden rounded-xl empty:hidden">
          <AvisoLocalizacao estado={localizacao} onTentar={solicitar} />
          {busca.isError && (
            <p className="bg-slate-100 px-4 py-2 text-sm text-slate-900">
              Não foi possível carregar as barbearias. Tente recarregar a página.
            </p>
          )}
        </div>

        {modo !== "cliente" && exemplo && (
          <section
            aria-label="Contexto do modo de simulação"
            className={`flex flex-col gap-3 rounded-2xl border p-4 text-sm sm:flex-row sm:items-center sm:justify-between ${
              modo === "pro" ? "border-amber-300 bg-amber-50" : "border-slate-300 bg-slate-100"
            }`}
          >
            <p>
              <strong>{modo === "pro" ? "Visão Barbeiro Pro" : "Visão Barbeiro Free"} ({exemplo.nome}):</strong>{" "}
              {modo === "pro"
                ? "aparece com prioridade e selo Destaque, e a Bancada Visual fica liberada na cadeira."
                : "aparece depois dos estabelecimentos Pro, sem WhatsApp e com a Bancada Visual bloqueada."}
            </p>
            <Link
              to={`/atendimento-visual?barbearia=${encodeURIComponent(exemplo.id)}`}
              className="flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {modo === "pro" ? "Abrir Bancada Visual" : "Testar Bloqueio da Bancada"}
            </Link>
          </section>
        )}

        <Filtros valor={filtros} onChange={setFiltros} soDistancia={soDistancia} onSoDistancia={setSoDistancia} />

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* `isolate` mantém os z-index altos do Leaflet abaixo do cabeçalho e dos modais. */}
          <div className="relative isolate h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[380px] lg:col-span-7 lg:h-[560px]">
            {/* `center` só vale na montagem; a `key` recria o mapa quando a origem muda. */}
            <MapContainer
              key={`${origem.lat},${origem.lng}`}
              center={[origem.lat, origem.lng]}
              zoom={ZOOM_POR_RAIO[filtros.raioKm]}
              className="h-full w-full"
            >
              <ControleDoMapa origem={origem} raioKm={filtros.raioKm} onCliqueFora={() => setSelecionado(undefined)} />
              <Circle
                center={[origem.lat, origem.lng]}
                radius={filtros.raioKm * 1000}
                interactive={false}
                pathOptions={{ color: "#0f172a", weight: 1.5, opacity: 0.45, fillOpacity: 0.04, dashArray: "6 6" }}
              />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {usandoGps && (
                <CircleMarker
                  center={[origem.lat, origem.lng]}
                  radius={9}
                  pathOptions={{ color: "#fff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }}
                >
                  <Popup>Você está aqui</Popup>
                </CircleMarker>
              )}
              {itens.map((e) => {
                const tipo = tipoDoPin(e);
                const pro = ehPro(e);
                return (
                  <Marker
                    key={`${e.tipo}-${e.id}`}
                    position={[e.localizacao.lat, e.localizacao.lng]}
                    icon={iconeDoPin(tipo, pro)}
                    title={`${e.nome} (${ESTILOS_PIN[tipo].rotulo}${pro ? ", Pro" : ""})`}
                    zIndexOffset={pro ? 1000 : 0}
                    eventHandlers={{ click: () => setSelecionado(`${e.tipo}-${e.id}`) }}
                  />
                );
              })}
            </MapContainer>
            {!itemSelecionado && <Legenda />}
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 px-1">
              <h2 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-slate-950">Resultados ({itens.length})</h2>
              <span className="text-xs font-medium text-slate-600">
                {soDistancia ? "Ordem: menor distância" : "Ordem: Pro primeiro + distância"}
              </span>
            </div>
            {busca.data && <ListaResultados itens={itens} selecionado={selecionado} onDetalhes={setSelecionado} />}
          </div>
        </div>
      </main>

      {itemSelecionado && (
        <div className="pointer-events-none fixed inset-0 z-[1100] [&>section]:pointer-events-auto">
          <CardPerfil
            item={itemSelecionado}
            referencia={usandoGps ? "de você" : "do centro"}
            onFechar={() => setSelecionado(undefined)}
          />
        </div>
      )}
    </div>
  );
}
