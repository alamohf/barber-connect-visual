import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import type { Barbearia, SubscriptionTier } from "@/domain";
import { AssinaturaProvider } from "@/contexts/AssinaturaContext";
import { PerfilBarbeariaPage } from "../PerfilBarbeariaPage";

const { obterPorIdMock } = vi.hoisted(() => ({
  obterPorIdMock: vi.fn(),
}));

vi.mock("@/infra", () => ({
  barbeariaRepository: {
    obterPorId: obterPorIdMock,
  },
}));

function criarBarbearia(plano: SubscriptionTier): Barbearia {
  return {
    tipo: "barbearia",
    id: "1",
    nome: "Barbearia de Teste",
    endereco: "Rua Principal, 100",
    bairro: "Centro",
    cidade: "Mossoró",
    localizacao: {
      lat: -5.187,
      lng: -37.344,
    },
    librasSupport: true,
    visualMenuActive: plano === "pro",
    plano,
    whatsapp: plano === "pro" ? "5584999999999" : undefined,
    horarioFuncionamento: "Segunda a sábado",
    avaliacao: 4.8,
    bio: "Barbearia de demonstração.",
    servicos: [
      {
        id: "1",
        nome: "Corte masculino",
        preco: 35,
        duracaoMin: 40,
      },
    ],
    recursosAcessibilidade: {
      libras: true,
      cadeiraRodas: false,
      comunicacaoEscrita: true,
      ambienteTranquilo: false,
      atendimentoNeurodivergentes: true,
    },
  };
}

function renderizarPerfil() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <AssinaturaProvider>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/perfil-barbearia?id=1"]}>
          <PerfilBarbeariaPage />
        </MemoryRouter>
      </QueryClientProvider>
    </AssinaturaProvider>,
  );
}

describe("PerfilBarbeariaPage - acesso ao WhatsApp", () => {
  beforeEach(() => {
    localStorage.clear();
    obterPorIdMock.mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it("plano Free: não exibe o botão de conversa e apresenta o paywall", async () => {
    obterPorIdMock.mockResolvedValue(criarBarbearia("free"));

    renderizarPerfil();

    expect(
      await screen.findByRole("button", {
        name: /Conhecer plano Pro/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: /Conversar/i,
      }),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: /Editar perfil/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("plano Pro com WhatsApp: exibe o botão de conversa", async () => {
    obterPorIdMock.mockResolvedValue(criarBarbearia("pro"));

    renderizarPerfil();

    expect(
      await screen.findByRole("button", {
        name: /Conversar/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: /Conhecer plano Pro/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("plano Pro sem número: apresenta aviso em vez de botão desabilitado", async () => {
    const barbearia = criarBarbearia("pro");
    barbearia.whatsapp = undefined;

    obterPorIdMock.mockResolvedValue(barbearia);

    renderizarPerfil();

    expect(
      await screen.findByRole("status"),
    ).toHaveTextContent(
      "O número do WhatsApp será exibido com a assinatura real.",
    );

    expect(
      screen.queryByRole("button", {
        name: /Conversar/i,
      }),
    ).not.toBeInTheDocument();
  });
});