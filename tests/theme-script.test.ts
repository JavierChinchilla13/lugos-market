import { describe, expect, it } from "vitest";
import { THEME_KEY, themeScript } from "../lib/theme-script";

function run(stored: string | null, prefersDark: boolean, throws = false) {
  const documentElement = { dataset: {} as Record<string, string>, style: {} as Record<string, string> };
  const localStorage = {
    getItem: (k: string) => {
      if (throws) throw new Error("bloqueado");
      return k === THEME_KEY ? stored : null;
    },
  };
  const matchMedia = () => ({ matches: prefersDark });
  new Function("localStorage", "matchMedia", "document", themeScript)(localStorage, matchMedia, { documentElement });
  return documentElement;
}

describe("script de tema (sin parpadeo)", () => {
  it("usa la preferencia guardada aunque el sistema diga lo contrario", () => {
    expect(run("light", true).dataset.theme).toBe("light");
    expect(run("dark", false).dataset.theme).toBe("dark");
  });
  it("sin elección guardada sigue prefers-color-scheme", () => {
    expect(run(null, true).dataset.theme).toBe("dark");
    expect(run(null, false).dataset.theme).toBe("light");
  });
  it("ignora valores inválidos guardados", () => {
    expect(run("azul", false).dataset.theme).toBe("light");
  });
  it("no rompe si el almacenamiento está bloqueado", () => {
    expect(() => run(null, true, true)).not.toThrow();
  });
  it("fija color-scheme para controles nativos", () => {
    expect(run("dark", false).style.colorScheme).toBe("dark");
  });
});
