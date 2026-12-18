import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Crown,
  MapPin,
  MessageCircle,
  Monitor,
} from "lucide-react";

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

export function AssinaturaPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const recurso = searchParams.get("recurso");
  const barbeariaId = searchParams.get("barbeariaId");

  const { planosSimulados, atualizarPlano } = useAssinatura();

  const {
    data: estabelecimento,
    isLoading,
  } = useQuery({
    queryKey: ["barbearia", barbeariaId],
    queryFn: () =>
      barbeariaRepository.obterPorId("barbearia", barbeariaId!),
    enabled: Boolean(barbeariaId),
  });

  const barbearia =
    estabelecimento?.tipo === "barbearia" ? estabelecimento : undefined;

  const planoAtual = barbeariaId
    ? planosSimulados[barbeariaId] ?? barbearia?.plano ?? "free"
    : "free";

  const rotaPerfil = barbeariaId
    ? `/perfil-barbearia?id=${encodeURIComponent(barbeariaId)}`
    : "/";

  const destino =
    recurso === "bancada-visual"
      ? barbeariaId
        ? `/atendimento-visual?barbearia=${encodeURIComponent(barbeariaId)}`
        : "/atendimento-visual"
      : rotaPerfil;

  const nomeRecurso =
    recurso === "bancada-visual"
      ? "Bancada Visual"
      : recurso === "whatsapp"
        ? "Contato direto pelo WhatsApp"
        : "Recursos exclusivos do Pro";

  const podeSimular = Boolean(barbeariaId && barbearia && !isLoading);

  function simularAtivacao() {
    if (!barbeariaId || !barbearia) return;

    atualizarPlano(barbeariaId, "pro");
    navigate(destino, { replace: true });
  }

  function simularCancelamento() {
    if (!barbeariaId || !barbearia) return;

    atualizarPlano(barbeariaId, "free");
    navigate(rotaPerfil, { replace: true });
  }

  function voltar() {
    navigate(rotaPerfil);
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <Button variant="ghost" onClick={voltar}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <header className="space-y-3 text-center">
          <Badge variant="secondary">BARBER CONNECT VISUAL</Badge>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Conheça o plano Pro
          </h1>

          <p className="mx-auto max-w-xl text-muted-foreground">
            Tenha mais destaque e ofereça uma experiência completa
            aos seus clientes.
          </p>

          {planoAtual === "free" && (
            <p className="text-sm text-muted-foreground">
              Você tentou acessar: <strong>{nomeRecurso}</strong>.
            </p>
          )}

          {barbearia && (
            <p className="text-sm text-muted-foreground">
              Estabelecimento: <strong>{barbearia.nome}</strong>
            </p>
          )}
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Plano Free</CardTitle>
              <p className="text-sm text-muted-foreground">Gratuito</p>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-3xl font-bold">R$ 0</p>

              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  Busca no mapa
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  Agendamento gratuito
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  Pin básico
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  Selos de acessibilidade
                </p>
              </div>

              {planoAtual === "free" && (
                <Badge variant="outline">Seu plano atual</Badge>
              )}
            </CardContent>
          </Card>

          <Card className="border-primary">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-primary" />
                <CardTitle>Plano Pro</CardTitle>
              </div>

              <p className="text-sm text-muted-foreground">
                Assinatura mensal
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-3xl font-bold">Pro</p>

              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-primary" />
                  Bancada Visual
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Prioridade no mapa
                </p>
                <p className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  Contato direto pelo WhatsApp
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  Recursos do plano Free
                </p>
              </div>

              {planoAtual === "free" ? (
                <Button
                  className="w-full"
                  onClick={simularAtivacao}
                  disabled={!podeSimular}
                >
                  Simular ativação do Pro
                </Button>
              ) : (
                <Badge>Seu plano atual</Badge>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="rounded-lg border p-4 text-sm text-muted-foreground">
          <strong className="text-foreground">
            Ambiente de demonstração
          </strong>
          <p className="mt-1">
            A ativação abaixo apenas simula a mudança de plano no navegador.
            Não realiza cobrança nem cria uma assinatura real.
            O checkout mensal será integrado posteriormente.
          </p>
        </div>

        {!barbeariaId && (
          <p className="text-center text-sm text-muted-foreground">
            Para simular a ativação, acesse esta tela a partir do perfil
            de uma barbearia.
          </p>
        )}

        {planoAtual === "pro" && barbeariaId && (
          <div className="text-center">
            <Button variant="outline" onClick={simularCancelamento}>
              Simular cancelamento e voltar ao Free
            </Button>
          </div>
        )}

        <div className="text-center">
          <Button variant="link" onClick={voltar}>
            {barbeariaId
              ? "Voltar ao perfil da barbearia"
              : "Voltar ao início"}
          </Button>
        </div>
      </div>
    </main>
  );
}