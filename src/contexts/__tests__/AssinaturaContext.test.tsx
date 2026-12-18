import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import {
  AssinaturaProvider,
  useAssinatura,
} from "../AssinaturaContext";

function ConsumidorDeAssinatura() {
  const { planosSimulados, atualizarPlano } = useAssinatura();

  return (
    <div>
      <output data-testid="planos">
        {JSON.stringify(planosSimulados)}
      </output>

      <button onClick={() => atualizarPlano("3", "pro")}>
        Ativar Pro na 3
      </button>

      <button onClick={() => atualizarPlano("4", "pro")}>
        Ativar Pro na 4
      </button>

      <button onClick={() => atualizarPlano("3", "free")}>
        Cancelar Pro na 3
      </button>
    </div>
  );
}

function renderizarContexto() {
  return render(
    <AssinaturaProvider>
      <ConsumidorDeAssinatura />
    </AssinaturaProvider>,
  );
}

describe("AssinaturaContext - planos por barbearia", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("mantém planos independentes para cada barbearia", () => {
    renderizarContexto();

    fireEvent.click(screen.getByRole("button", { name: "Ativar Pro na 3" }));

    expect(screen.getByTestId("planos").textContent).toBe(
      JSON.stringify({ "3": "pro" }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Ativar Pro na 4" }));

    expect(screen.getByTestId("planos").textContent).toBe(
      JSON.stringify({ "3": "pro", "4": "pro" }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancelar Pro na 3" }));

    expect(screen.getByTestId("planos").textContent).toBe(
      JSON.stringify({ "3": "free", "4": "pro" }),
    );
  });

  it("persiste os planos simulados no armazenamento local", () => {
    renderizarContexto();

    fireEvent.click(screen.getByRole("button", { name: "Ativar Pro na 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Ativar Pro na 4" }));

    const salvo = localStorage.getItem(
      "barber-connect-assinaturas-simuladas",
    );

    expect(salvo).not.toBeNull();
    expect(JSON.parse(salvo!)).toEqual({
      "3": "pro",
      "4": "pro",
    });
  });
});