
import "@testing-library/jest-dom";
import { vi } from "vitest";

const armazenamento = new Map<string, string>();

const localStorageMock: Storage = {
  get length() {
    return armazenamento.size;
  },

  clear() {
    armazenamento.clear();
  },

  getItem(chave) {
    return armazenamento.get(String(chave)) ?? null;
  },

  key(indice) {
    return Array.from(armazenamento.keys())[indice] ?? null;
  },

  removeItem(chave) {
    armazenamento.delete(String(chave));
  },

  setItem(chave, valor) {
    armazenamento.set(String(chave), String(valor));
  },
};

vi.stubGlobal("localStorage", localStorageMock);

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
