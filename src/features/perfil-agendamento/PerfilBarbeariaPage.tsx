
import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Accessibility,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Pencil,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  podeExibirWhatsapp,
  type Barbearia,
  type RecursosAcessibilidade,
} from "@/domain";
import { barbeariaRepository } from "@/infra";
import { useAssinatura } from "@/contexts/AssinaturaContext";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CHAVE_PERFIS = "barber-connect-perfis-editados";

type PerfilEditavel = Pick<
  Barbearia,
  | "nome"
  | "endereco"
  | "bairro"
  | "cidade"
  | "bio"
  | "horarioFuncionamento"
  | "recursosAcessibilidade"
>;

type FormularioPerfil = {
  nome: string;
  endereco: string;
  bairro: string;
  cidade: string;
  bio: string;
  horarioFuncionamento: string;
  recursosAcessibilidade: Required<RecursosAcessibilidade>;
};

const opcoesAcessibilidade: {
  chave: keyof RecursosAcessibilidade;
  titulo: string;
  descricao: string;
}[] = [
  {
    chave: "libras",
    titulo: "Atendimento em Libras",
    descricao: "Profissional preparado para comunicação em Libras.",
  },
  {
    chave: "cadeiraRodas",
    titulo: "Acesso para cadeira de rodas",
    descricao: "Estrutura acessível para pessoas com mobilidade reduzida.",
  },
  {
    chave: "comunicacaoEscrita",
    titulo: "Comunicação por escrito",
    descricao: "Possibilidade de atendimento com apoio de texto.",
  },
  {
    chave: "ambienteTranquilo",
    titulo: "Ambiente tranquilo",
    descricao: "Espaço com estímulos sonoros e visuais reduzidos.",
  },
  {
    chave: "atendimentoNeurodivergentes",
    titulo: "Atendimento inclusivo",
    descricao: "Atenção às necessidades individuais dos clientes.",
  },
];

function criarFormulario(barbearia: Barbearia): FormularioPerfil {
  const recursos = barbearia.recursosAcessibilidade ?? {};

  return {
    nome: barbearia.nome,
    endereco: barbearia.endereco,
    bairro: barbearia.bairro,
    cidade: barbearia.cidade,
    bio: barbearia.bio ?? "",
    horarioFuncionamento: barbearia.horarioFuncionamento ?? "",
    recursosAcessibilidade: {
      libras: recursos.libras ?? barbearia.librasSupport,
      cadeiraRodas: recursos.cadeiraRodas ?? false,
      comunicacaoEscrita: recursos.comunicacaoEscrita ?? false,
      ambienteTranquilo: recursos.ambienteTranquilo ?? false,
      atendimentoNeurodivergentes:
        recursos.atendimentoNeurodivergentes ?? false,
    },
  };
}

function lerPerfilSalvo(id: string): Partial<PerfilEditavel> | null {
  try {
    const salvo = localStorage.getItem(CHAVE_PERFIS);

    if (!salvo) return null;

    const perfis: Record<string, Partial<PerfilEditavel>> =
      JSON.parse(salvo);

    return perfis[id] ?? null;
  } catch {
    return null;
  }
}

function salvarPerfilLocal(
  id: string,
  perfil: PerfilEditavel,
): boolean {
  try {
    const salvo = localStorage.getItem(CHAVE_PERFIS);

    const perfis: Record<string, Partial<PerfilEditavel>> = salvo
      ? JSON.parse(salvo)
      : {};

    perfis[id] = perfil;

    localStorage.setItem(CHAVE_PERFIS, JSON.stringify(perfis));

    return true;
  } catch {
    return false;
  }
}

function aplicarPerfilSalvo(
  barbearia: Barbearia,
): Barbearia {
  const salvo = lerPerfilSalvo(barbearia.id);

  if (!salvo) return barbearia;

  const recursosAcessibilidade = {
    ...barbearia.recursosAcessibilidade,
    ...salvo.recursosAcessibilidade,
  };

  return {
    ...barbearia,
    ...salvo,
    recursosAcessibilidade,
    librasSupport:
      recursosAcessibilidade.libras ?? barbearia.librasSupport,
  };
}

export function PerfilBarbeariaPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const [paywallAberto, setPaywallAberto] = useState(false);
  const [edicaoAberta, setEdicaoAberta] = useState(false);
  const [formulario, setFormulario] =
    useState<FormularioPerfil | null>(null);
  const [mensagem, setMensagem] = useState("");

  const { tierSimulado } = useAssinatura();

  const barbeariaId = searchParams.get("id") ?? "1";

  const {
    data: estabelecimento,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["barbearia", barbeariaId],
    queryFn: async () => {
      const resultado = await barbeariaRepository.obterPorId(
        "barbearia",
        barbeariaId,
      );

      if (!resultado || resultado.tipo !== "barbearia") {
        return resultado;
      }

      return aplicarPerfilSalvo(resultado);
    },
  });

  const barbearia =
    estabelecimento?.tipo === "barbearia"
      ? estabelecimento
      : undefined;

  useEffect(() => {
    if (barbearia) {
      setFormulario(criarFormulario(barbearia));
    }
  }, [barbearia]);

  function abrirEdicao() {
    if (!barbearia) return;

    setFormulario(criarFormulario(barbearia));
    setMensagem("");
    setEdicaoAberta(true);
  }

  function salvarEdicao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!barbearia || !formulario) return;

    const perfil: PerfilEditavel = {
      nome: formulario.nome.trim(),
      endereco: formulario.endereco.trim(),
      bairro: formulario.bairro.trim(),
      cidade: formulario.cidade.trim(),
      bio: formulario.bio.trim(),
      horarioFuncionamento:
        formulario.horarioFuncionamento.trim(),
      recursosAcessibilidade: formulario.recursosAcessibilidade,
    };

    if (
      !perfil.nome ||
      !perfil.endereco ||
      !perfil.bairro ||
      !perfil.cidade
    ) {
      setMensagem("Preencha nome, endereço, bairro e cidade.");
      return;
    }

    const salvou = salvarPerfilLocal(barbearia.id, perfil);

    if (!salvou) {
      setMensagem("Não foi possível salvar. Verifique o armazenamento do navegador.");
      return;
    }

    queryClient.setQueryData<Barbearia>(
      ["barbearia", barbeariaId],
      (atual) => {
        if (!atual) return barbearia;

        return {
          ...atual,
          ...perfil,
          recursosAcessibilidade: perfil.recursosAcessibilidade,
          librasSupport:
            perfil.recursosAcessibilidade?.libras ?? false,
        };
      },
    );

    setMensagem("Perfil atualizado com sucesso neste navegador.");
    setEdicaoAberta(false);
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <p className="text-muted-foreground">
          Carregando perfil da barbearia...
        </p>
      </main>
    );
  }

  if (isError || !barbearia) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardContent className="space-y-4 p-6 text-center">
            <h1 className="text-xl font-bold">
              Não foi possível carregar o perfil
            </h1>

            <p className="text-sm text-muted-foreground">
              Verifique se o estabelecimento existe e tente novamente.
            </p>

            <Button className="w-full" onClick={() => navigate("/")}>
              Voltar ao início
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const planoAtual = tierSimulado ?? barbearia.plano;
  const ehPro = podeExibirWhatsapp(planoAtual);
  const whatsappValido = (barbearia.whatsapp ?? "").replace(/\D/g, "");

  const recursosAtivos = opcoesAcessibilidade.filter(
    (opcao) =>
      barbearia.recursosAcessibilidade?.[opcao.chave] ??
      (opcao.chave === "libras" && barbearia.librasSupport),
  );

  const rotaAssinatura =
    `/assinatura?recurso=whatsapp&barbeariaId=${encodeURIComponent(barbearia.id)}`;

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-primary">
              BARBER CONNECT VISUAL
            </p>

            <h1 className="mt-1 text-3xl font-bold">
              Perfil da barbearia
            </h1>

            <p className="mt-2 text-muted-foreground">
              Conheça o estabelecimento, seus serviços e recursos de acessibilidade.
            </p>
          </div>

          <Button onClick={abrirEdicao}>
            <Pencil className="mr-2 h-4 w-4" />
            Editar perfil
          </Button>
        </header>

        {mensagem && (
          <p className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
            {mensagem}
          </p>
        )}

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Accessibility className="h-10 w-10" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold">
                    {barbearia.nome}
                  </h2>

                  <Badge variant={ehPro ? "default" : "secondary"}>
                    {ehPro ? "Plano Pro" : "Plano Free"}
                  </Badge>
                </div>

                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {barbearia.endereco}, {barbearia.bairro} - {barbearia.cidade}
                </p>

                {barbearia.avaliacao !== undefined && (
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <strong>{barbearia.avaliacao.toFixed(1)}</strong>
                    <span className="text-muted-foreground">
                      Avaliação
                    </span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sobre a barbearia</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              {barbearia.bio || "Nenhuma descrição cadastrada."}
            </p>

            <div className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 text-primary" />

              <div>
                <p className="font-medium">Funcionamento</p>
                <p className="text-sm text-muted-foreground">
                  {barbearia.horarioFuncionamento || "Não informado"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Accessibility className="h-5 w-5 text-primary" />
              <CardTitle>Compromisso com a acessibilidade</CardTitle>
            </div>

            <p className="text-sm text-muted-foreground">
              Recursos informados pela própria barbearia.
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            {opcoesAcessibilidade.map((opcao) => {
              const valor =
                barbearia.recursosAcessibilidade?.[opcao.chave] ??
                (opcao.chave === "libras" && barbearia.librasSupport);

              return (
                <div
                  key={opcao.chave}
                  className="flex items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold">{opcao.titulo}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {opcao.descricao}
                    </p>
                  </div>

                  {valor ? (
                    <Badge className="shrink-0 gap-1">
                      <Check className="h-3 w-3" />
                      Disponível
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="shrink-0">
                      Não informado
                    </Badge>
                  )}
                </div>
              );
            })}

            {recursosAtivos.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t pt-4">
                {recursosAtivos.map((recurso) => (
                  <Badge
                    key={recurso.chave}
                    variant="secondary"
                    className="gap-1 px-3 py-1"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {recurso.titulo}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Serviços oferecidos</CardTitle>
            <p className="text-sm text-muted-foreground">
              Conheça os serviços disponíveis nesta barbearia.
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            {barbearia.servicos.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nenhum serviço cadastrado.
              </p>
            ) : (
              barbearia.servicos.map((servico) => (
                <div
                  key={servico.id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-4"
                >
                  <div>
                    <p className="font-semibold">{servico.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      Aproximadamente {servico.duracaoMin} minutos
                    </p>
                  </div>

                  <p className="font-bold text-primary">
                    R$ {servico.preco.toFixed(2).replace(".", ",")}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-1 h-6 w-6 text-primary" />

              <div>
                <h3 className="font-bold">Contato pelo WhatsApp</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {ehPro
                    ? "Entre em contato diretamente com a barbearia."
                    : "O contato direto pelo WhatsApp é exclusivo do plano Pro."}
                </p>
              </div>
            </div>

            {ehPro ? (
              <Button
                disabled={!whatsappValido}
                onClick={() =>
                  window.open(
                    `https://wa.me/${whatsappValido}`,
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Conversar
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => setPaywallAberto(true)}
              >
                <ShieldCheck className="mr-2 h-4 w-4" />
                Conhecer plano Pro
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-1 h-6 w-6 text-primary" />

              <div>
                <h3 className="font-bold">Agende seu atendimento</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Escolha um serviço, uma data e um horário para sua visita.
                </p>
              </div>
            </div>

            <Button
              onClick={() =>
                navigate(
                  `/agendamento?barbeariaId=${encodeURIComponent(barbearia.id)}`,
                )
              }
            >
              <CalendarDays className="mr-2 h-4 w-4" />
              Agendar horário
            </Button>
          </CardContent>
        </Card>

        <Dialog open={edicaoAberta} onOpenChange={setEdicaoAberta}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Editar perfil da barbearia</DialogTitle>
              <DialogDescription>
                Atualize as informações e os recursos de acessibilidade.
              </DialogDescription>
            </DialogHeader>

            {formulario && (
              <form onSubmit={salvarEdicao} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <label htmlFor="perfil-nome" className="text-sm font-medium">
                      Nome da barbearia
                    </label>
                    <input
                      id="perfil-nome"
                      required
                      value={formulario.nome}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          nome: event.target.value,
                        })
                      }
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label htmlFor="perfil-endereco" className="text-sm font-medium">
                      Endereço
                    </label>
                    <input
                      id="perfil-endereco"
                      required
                      value={formulario.endereco}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          endereco: event.target.value,
                        })
                      }
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="perfil-bairro" className="text-sm font-medium">
                      Bairro
                    </label>
                    <input
                      id="perfil-bairro"
                      required
                      value={formulario.bairro}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          bairro: event.target.value,
                        })
                      }
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="perfil-cidade" className="text-sm font-medium">
                      Cidade
                    </label>
                    <input
                      id="perfil-cidade"
                      required
                      value={formulario.cidade}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          cidade: event.target.value,
                        })
                      }
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label htmlFor="perfil-bio" className="text-sm font-medium">
                      Descrição
                    </label>
                    <textarea
                      id="perfil-bio"
                      rows={3}
                      value={formulario.bio}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          bio: event.target.value,
                        })
                      }
                      className="w-full resize-y rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <label htmlFor="perfil-horario" className="text-sm font-medium">
                      Horário de funcionamento
                    </label>
                    <input
                      id="perfil-horario"
                      value={formulario.horarioFuncionamento}
                      onChange={(event) =>
                        setFormulario({
                          ...formulario,
                          horarioFuncionamento: event.target.value,
                        })
                      }
                      placeholder="Ex.: Segunda a sábado, das 8h às 18h"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold">
                      Recursos de acessibilidade
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Marque somente os recursos realmente oferecidos.
                    </p>
                  </div>

                  <div className="space-y-3 rounded-lg border p-4">
                    {opcoesAcessibilidade.map((opcao) => (
                      <label
                        key={opcao.chave}
                        className="flex cursor-pointer items-start gap-3"
                      >
                        <input
                          type="checkbox"
                          checked={
                            formulario.recursosAcessibilidade[opcao.chave]
                          }
                          onChange={(event) =>
                            setFormulario({
                              ...formulario,
                              recursosAcessibilidade: {
                                ...formulario.recursosAcessibilidade,
                                [opcao.chave]: event.target.checked,
                              },
                            })
                          }
                          className="mt-1 h-4 w-4 accent-primary"
                        />

                        <span>
                          <span className="block text-sm font-medium">
                            {opcao.titulo}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {opcao.descricao}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {mensagem && (
                  <p role="alert" className="text-sm text-destructive">
                    {mensagem}
                  </p>
                )}

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEdicaoAberta(false)}
                  >
                    Cancelar
                  </Button>

                  <Button type="submit">
                    Salvar alterações
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={paywallAberto} onOpenChange={setPaywallAberto}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Recurso exclusivo do plano Pro</DialogTitle>
              <DialogDescription>
                O contato direto pelo WhatsApp é um benefício das
                barbearias assinantes do plano Pro.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-lg bg-muted p-4 text-sm">
              <p className="font-semibold">
                Com o plano Pro você tem:
              </p>

              <ul className="mt-3 space-y-2">
                <li>• Contato direto pelo WhatsApp.</li>
                <li>• Bancada Visual para atendimento.</li>
                <li>• Prioridade no mapa.</li>
              </ul>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setPaywallAberto(false)}
              >
                Agora não
              </Button>

              <Button
                onClick={() => {
                  setPaywallAberto(false);
                  navigate(rotaAssinatura);
                }}
              >
                Conhecer plano Pro
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
