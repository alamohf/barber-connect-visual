import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, CheckCircle2, Clock, EarOff, Hand, MapPin, MessageCircle, Monitor, Star, X } from "lucide-react";
import { HORARIOS_ATENDIMENTO, podeExibirWhatsapp, type BarbeariaProxima, type RecursosAcessibilidade } from "@/domain";
import { barbeariaRepository, reservaRepository } from "@/infra";
import { useMeusAgendamentos } from "./useMeusAgendamentos";

const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const km = (valor: number) => `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;

const ROTULOS: [Exclude<keyof RecursosAcessibilidade, "libras">, string][] = [
  ["cadeiraRodas", "Cadeira de rodas"],
  ["comunicacaoEscrita", "Comunicação por escrito"],
  ["ambienteTranquilo", "Ambiente tranquilo"],
  ["atendimentoNeurodivergentes", "Atendimento a neurodivergentes"],
];

/** "YYYY-MM-DD" e "HH:mm" no relógio do aparelho. */
function agora() {
  const d = new Date();
  const dois = (n: number) => String(n).padStart(2, "0");
  return { data: `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`, hora: `${dois(d.getHours())}:${dois(d.getMinutes())}` };
}

function primeiraData() {
  const { data, hora } = agora();
  if (HORARIOS_ATENDIMENTO.some((h) => h > hora)) return data;
  const amanha = new Date(`${data}T12:00:00`);
  amanha.setDate(amanha.getDate() + 1);
  return amanha.toISOString().slice(0, 10);
}

interface Props {
  /** Item da busca (distância e plano já com a simulação aplicada). */
  item: BarbeariaProxima;
  onClose: () => void;
  onAbrirBancadaVisual: () => void;
}

export function BarbeariaModal({ item, onClose, onAbrirBancadaVisual }: Props) {
  const cliente = useQueryClient();
  const hoje = agora().data;
  const [clienteNome, setClienteNome] = useState("");
  const [data, setData] = useState(primeiraData);
  const [escolha, setEscolha] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [confirmado, setConfirmado] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  // O perfil completo traz os serviços; a busca pode trazer só o resumo.
  const perfil = useQuery({
    queryKey: ["barbearia", item.id],
    queryFn: () => barbeariaRepository.obterPorId("barbearia", item.id),
  }).data;
  const barbearia = { ...item, ...(perfil?.tipo === "barbearia" ? perfil : {}), plano: item.plano };
  const distanciaKm = item.distanciaKm;

  const ocupados = useQuery({
    queryKey: ["horariosOcupados", item.id, data],
    queryFn: () => reservaRepository.horariosOcupados(item.id, data),
    enabled: !!data,
  }).data ?? [];
  const momento = agora();
  const livres = HORARIOS_ATENDIMENTO.filter((h) => !ocupados.includes(h) && (data > momento.data || h > momento.hora));
  const horario = livres.find((h) => h === escolha) ?? livres.find((h) => h === "10:30") ?? livres[0] ?? "";

  const isPro = podeExibirWhatsapp(barbearia.plano);
  const servicoSelecionado = barbearia.servicos.find((s) => s.id === servicoId) ?? barbearia.servicos[0];
  const agendamentosDaBarbearia = useMeusAgendamentos().filter((a) => a.barbeariaId === item.id);
  const recursos = ROTULOS.filter(([chave]) => barbearia.recursosAcessibilidade?.[chave]).map(([, rotulo]) => rotulo);
  const numero = barbearia.whatsapp?.replace(/\D/g, "");
  const whatsappHref = numero
    ? `https://wa.me/${numero}?text=${encodeURIComponent(`Olá! Vi o perfil da ${barbearia.nome} no Barber Connect Visual e gostaria de agendar um horário.`)}`
    : "";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!servicoSelecionado || !horario) return;
    setErro("");
    setSalvando(true);
    try {
      await reservaRepository.reservar({
        barbeariaId: item.id,
        servicoId: servicoSelecionado.id,
        clienteNome: clienteNome.trim(),
        data,
        horario,
      });
      setEscolha(horario);
      setConfirmado(true);
      cliente.invalidateQueries({ queryKey: ["horariosOcupados", item.id] });
    } catch (falha) {
      setErro(falha instanceof Error ? falha.message : "Não foi possível realizar o agendamento.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-barbearia-titulo"
    >
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl">
        {/* Alça de arraste visual no mobile */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              {isPro && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" aria-hidden="true" />
                  <span>Destaque · Plano Pro</span>
                </div>
              )}
              <h2
                id="modal-barbearia-titulo"
                className="font-display text-xl font-bold text-slate-950 leading-tight"
              >
                {barbearia.nome}
              </h2>
              {barbearia.profissional && (
                <p className="text-sm text-slate-600 mt-0.5">
                  Profissional: <span className="font-medium text-slate-900">{barbearia.profissional}</span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes da barbearia"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Endereço e metadados */}
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {barbearia.endereco} — {barbearia.bairro}, {barbearia.cidade}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
              <span className="font-mono tabular-nums font-bold text-slate-900">
                {km(distanciaKm)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{barbearia.horarioFuncionamento}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Avaliação {barbearia.avaliacao?.toFixed(1).replace('.', ',') ?? '—'}
              </span>
            </div>
          </div>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{barbearia.bio}</p>

          {/* Selos de Acessibilidade */}
          <div className="mt-4 flex flex-wrap gap-2">
            {barbearia.isDeafProfessional && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold">
                <EarOff className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                <span>Barbeiro Surdo</span>
              </div>
            )}
            {barbearia.librasSupport && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold">
                <Hand className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Atendimento em Libras</span>
              </div>
            )}
            {barbearia.visualMenuActive && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-900 text-xs font-semibold">
                <Monitor className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
                <span>Bancada Visual Ativa</span>
              </div>
            )}
          </div>

          {recursos.length > 0 && (
            <ul aria-label="Recursos de acessibilidade" className="mt-2 flex flex-wrap gap-2">
              {recursos.map((rotulo) => (
                <li key={rotulo} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold">
                  {rotulo}
                </li>
              ))}
            </ul>
          )}

          {/* Botão direto para WhatsApp (exclusivo para perfis Pro) */}
          {isPro && whatsappHref ? (
            <div className="mt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar direto no WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              {isPro
                ? 'O número do WhatsApp será exibido com a assinatura real.'
                : 'Contato direto via WhatsApp disponível apenas em barbearias do Plano Pro. Utilize o agendamento abaixo.'}
            </div>
          )}

          {/* Atalho para simular na Bancada Visual se ativa */}
          {barbearia.visualMenuActive && (
            <button
              type="button"
              onClick={onAbrirBancadaVisual}
              className="mt-2.5 w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Monitor className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Montar meu corte na Bancada Visual</span>
            </button>
          )}

          {/* Formulário simples de Agendamento */}
          <div className="mt-6 pt-5 border-t border-slate-200">
            <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-700" aria-hidden="true" />
              <span>Agendar Horário</span>
            </h3>

            {confirmado ? (
              <div className="mt-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>Agendamento confirmado para {barbearia.nome}!</span>
                </div>
                <p className="text-xs text-emerald-900 mt-1">
                  Salvo na sua lista de agendamentos e na agenda da barbearia ({data.split('-').reverse().join('/')} às {escolha}).
                </p>
                <button
                  type="button"
                  onClick={() => { setConfirmado(false); setEscolha(''); }}
                  className="mt-3 min-h-[40px] px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
                >
                  Fazer outro agendamento
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-3">
                <div>
                  <label htmlFor="ag-nome" className="block text-xs font-semibold text-slate-700 mb-1">
                    Seu nome
                  </label>
                  <input
                    id="ag-nome"
                    type="text"
                    value={clienteNome}
                    required
                    minLength={2}
                    maxLength={60}
                    onChange={(e) => setClienteNome(e.target.value)}
                    placeholder="Ex: João Pedro"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="ag-servico" className="block text-xs font-semibold text-slate-700 mb-1">
                    Serviço
                  </label>
                  <select
                    id="ag-servico"
                    value={servicoSelecionado?.id ?? ''}
                    onChange={(e) => setServicoId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  >
                    {barbearia.servicos.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nome} — {reais(s.preco)} ({s.duracaoMin} min)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="ag-data" className="block text-xs font-semibold text-slate-700 mb-1">
                      Data
                    </label>
                    <input
                      id="ag-data"
                      type="date"
                      min={hoje}
                      value={data}
                      onChange={(e) => { setData(e.target.value); setEscolha(''); }}
                      required
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="ag-horario" className="block text-xs font-semibold text-slate-700 mb-1">
                      Horário
                    </label>
                    <select
                      id="ag-horario"
                      value={horario}
                      onChange={(e) => setEscolha(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    >
                      {livres.length === 0 && <option value="">Sem horários neste dia</option>}
                      {livres.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {erro && <p role="alert" className="text-xs font-semibold text-red-700">{erro}</p>}

                <button
                  type="submit"
                  disabled={!horario || salvando}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirmar Agendamento</span>
                </button>
              </form>
            )}

            {agendamentosDaBarbearia.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Agendamentos registrados nesta barbearia ({agendamentosDaBarbearia.length}):
                </p>
                <ul className="space-y-1.5">
                  {agendamentosDaBarbearia.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2"
                    >
                      <span className="truncate font-medium">
                        {item.clienteNome} · {item.servico}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 shrink-0">
                        {item.data} {item.horario}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
