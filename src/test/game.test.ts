import { describe, expect, it } from "vitest";
import { canEnterWorld, challenges, greetingFor, heroLabelFor, passwordRules } from "@/lib/game";

describe("Reglas de Mundo Digital", () => {
  it("exige al menos 8 caracteres", () => { expect(passwordRules("Aa1!aaa")[0]).toBe(false); expect(passwordRules("Aa1!aaaa")[0]).toBe(true); });
  it("exige una mayúscula", () => { expect(passwordRules("abcdef1!")[1]).toBe(false); expect(passwordRules("Abcdef1!")[1]).toBe(true); });
  it("exige una minúscula", () => { expect(passwordRules("ABCDEF1!")[2]).toBe(false); expect(passwordRules("AbCDEF1!")[2]).toBe(true); });
  it("exige un número", () => { expect(passwordRules("Abcdefg!")[3]).toBe(false); expect(passwordRules("Abcdef1!")[3]).toBe(true); });
  it("exige un símbolo especial, no un espacio", () => { expect(passwordRules("Abcdef1 ")[4]).toBe(false); expect(passwordRules("Abcdef1!")[4]).toBe(true); });
  it("bloquea mundos hasta completar el anterior", () => { expect(canEnterWorld(1, 0)).toBe(false); expect(canEnterWorld(1, 1)).toBe(true); expect(canEnterWorld(3, 2)).toBe(false); expect(canEnterWorld(3, 3)).toBe(true); });
  it("incluye cinco desafíos para cruzar el río", () => { expect(challenges[2]).toHaveLength(5); });
  it("usa al chico cuando se elige niño", () => { expect(heroLabelFor("boy")).toBe("un chico internauta"); expect(greetingFor("boy")).toBe("¡Muy bien, guardián!"); });
  it("usa a la chica cuando se elige niña", () => { expect(heroLabelFor("girl")).toBe("una chica internauta"); expect(greetingFor("girl")).toBe("¡Muy bien, guardiana!"); });
});