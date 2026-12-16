
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Scissors,
} from "lucide-react";

import {
  HORARIOS_ATENDIMENTO,
  HorarioOcupadoError,
  type Agendamento,
} from "@/domain";
import { barbeariaRepository, reservaRepository } from "@/infra";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatarData(data: string) {
  return new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR");
}

export function AgendamentoPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const barbeariaId = searchParams.get("barbeariaId") ?? "1";

  const [clienteNome, setClienteNome] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [confirmado, setConfirmado] = useState<Agendamento | null>(null);
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const {
    data: estabelecimento,
    isLoading: carregandoBarbearia,
    isError: erroBarbearia,
  } = useQuery({
    queryKey: ["barbearia", barbeariaId],
    queryFn: () => barbeariaRepository.obterPorId("barbearia", barbeariaId),
  });

  const barbearia =
    estabelecimento?.tipo === "barbearia" ? estabelecimento : undefined;

  const {
    data: horariosOcupados = [],
    isLoading: carregandoHorarios,
    isError: erroHorarios,
  } = useQuery({
    queryKey: ["horariosOcupados", barbeariaId, data],
    queryFn: () => reservaRepository.horariosOcupados(barbeariaId, data),
    enabled: Boolean(data && barbearia),
  });

  const servico = barbearia?.servicos.find(
    (item) => item.id === servicoId,
  );

  const dataMinima = useMemo(() => {
    const hoje = new Date();

    return [
      hoje.getFullYear(),
      String(hoje.getMonth() + 1).padStart(2, "0"),
      String(hoje.getDate()).padStart(2, "0"),
    ].join("-");
  }, []);

  async function confirmarAgendamento() {
    setErro("");

    if (
      !barbearia ||
      !clienteNome.trim() ||
      clienteNome.trim().length < 2 ||
      !servico ||
      !data ||
      !horario
    ) {
      setErro("Preencha corretamente todos os campos.");
      return;
    }

    if (horariosOcupados.includes(horario)) {
      setErro("Esse horário já está reservado. Escolha outro.");
      return;
    }

    try {
      setSalvando(true);

      const resultado = await reservaRepository.reservar({
        barbeariaId: barbearia.id,
        servicoId: servico.id,
        clienteNome: clienteNome.trim(),
        data,
        horario,
      });

      setConfirmado(resultado);
    } catch (error) {
      if (error instanceof HorarioOcupadoError) {
        setErro("Esse horário acabou de ser reservado. Escolha outro.");
      } else {
        setErro(
          error instanceof Error
            ? error.message
            : "Não foi possível realizar o agendamento.",
        );
      }
    } finally {
      setSalvando(false);
    }
  }

  if (carregandoBarbearia) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Carregando barbearia...
      </main>
    );
  }

  if (erroBarbearia || !barbearia) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p>Não foi possível encontrar essa barbearia.</p>
        <Button onClick={() => navigate("/mapa")}>
          Voltar ao mapa
        </Button>
      </main>
    );
  }

  if (confirmado) {
    return (
      <main className="min-h-screen bg-background px-4 py-12">
        <Card className="mx-auto max-w-lg">
          <CardContent className="space-y-5 p-8 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />

            <h1 className="text-2xl font-bold">
              Agendamento confirmado!
            </h1>

            <p className="text-muted-foreground">
              Seu horário foi registrado com sucesso.
            </p>

            <div className="rounded-lg bg-muted p-4 text-left text-sm">
              <p><strong>Barbearia:</strong> {confirmado.barbeariaNome}</p>
              <p><strong>Cliente:</strong> {confirmado.clienteNome}</p>
              <p><strong>Serviço:</strong> {confirmado.servico}</p>
              <p><strong>Data:</strong> {formatarData(confirmado.data)}</p>
              <p><strong>Horário:</strong> {confirmado.horario}</p>
              <p>
                <strong>Valor:</strong>{" "}
                R$ {confirmado.preco.toFixed(2).replace(".", ",")}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Código: {confirmado.id}
              </p>
            </div>

            <Button
              className="w-full"
              onClick={() => navigate(`/perfil-barbearia?id=${barbeariaId}`)}
            >
              Voltar ao perfil
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <header>
          <p className="text-sm font-medium text-primary">
            BARBER CONNECT VISUAL
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Agendar atendimento
          </h1>
          <p className="mt-2 text-muted-foreground">
            Escolha o serviço, a data e o horário desejados.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>{barbearia.nome}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="cliente">Nome do cliente</Label>
              <Input
                id="cliente"
                value={clienteNome}
                onChange={(e) => setClienteNome(e.target.value)}
                placeholder="Digite seu nome"
                maxLength={60}
              />
            </div>

            <div className="space-y-3">
              <Label>Escolha o serviço</Label>

              {barbearia.servicos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setServicoId(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition ${
                    servicoId === item.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Scissors className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-semibold">{item.nome}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.duracaoMin} minutos
                      </p>
                    </div>
                  </div>

                  <strong>
                    R$ {item.preco.toFixed(2).replace(".", ",")}
                  </strong>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="data">
                <CalendarDays className="mr-2 inline h-4 w-4" />
                Data do atendimento
              </Label>

              <Input
                id="data"
                type="date"
                min={dataMinima}
                value={data}
                onChange={(e) => {
                  setData(e.target.value);
                  setHorario("");
                }}
              />
            </div>

            <div className="space-y-3">
              <Label>
                <Clock className="mr-2 inline h-4 w-4" />
                Escolha o horário
              </Label>

              {carregandoHorarios && (
                <p className="text-sm text-muted-foreground">
                  Consultando horários disponíveis...
                </p>
              )}

              {erroHorarios && (
                <p role="alert" className="text-sm text-destructive">
                  Não foi possível consultar os horários. Tente novamente.
                </p>
              )}

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {HORARIOS_ATENDIMENTO.map((hora) => {
                  const ocupado = horariosOcupados.includes(hora);

                  return (
                    <Button
                      key={hora}
                      type="button"
                      variant={horario === hora ? "default" : "outline"}
                      disabled={
                        !data ||
                        carregandoHorarios ||
                        erroHorarios ||
                        ocupado
                      }
                      onClick={() => setHorario(hora)}
                    >
                      {ocupado ? `${hora} · Ocupado` : hora}
                    </Button>
                  );
                })}
              </div>
            </div>

            {servico && (
              <div className="rounded-lg bg-muted p-4">
                <p className="font-semibold">Resumo</p>
                <p className="mt-2 text-sm">{servico.nome}</p>
                <p className="text-sm text-muted-foreground">
                  Duração: {servico.duracaoMin} minutos
                </p>
                <p className="mt-2 font-bold text-primary">
                  R$ {servico.preco.toFixed(2).replace(".", ",")}
                </p>
              </div>
            )}

            {erro && (
              <p role="alert" className="text-sm font-medium text-destructive">
                {erro}
              </p>
            )}

            <Button
              className="w-full"
              size="lg"
              disabled={salvando || carregandoHorarios || erroHorarios}
              onClick={() => void confirmarAgendamento()}
            >
              {salvando ? "Confirmando..." : "Confirmar agendamento"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
