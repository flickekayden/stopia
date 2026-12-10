import { describe, expect, test } from "bun:test";
import { INFILTRADO_WORDS, infiltradoSecretView } from "../src/lib/party-content.server";

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

describe("Infiltrado: private context hints", () => {
  for (const item of INFILTRADO_WORDS) {
    test(`${item.word}: hint gives context without naming the answer`, () => {
      expect(item.hint.length).toBeGreaterThan(20);
      expect(normalize(item.hint)).not.toContain(normalize(item.word));
      expect(infiltradoSecretView(item.word, "infiltrado")).toEqual({ role: "infiltrado", word: null, contextHint: item.hint });
    });
  }
  test("citizens see the answer, not the infiltrator hint", () => {
    expect(infiltradoSecretView("Pizza", "cidadao")).toEqual({ role: "cidadao", word: "Pizza", contextHint: null });
  });
  test("spectators see neither answer nor hint", () => {
    expect(infiltradoSecretView("Pizza", "espectador")).toEqual({ role: "espectador", word: null, contextHint: null });
  });
  test("unknown words in older rounds do not disclose an answer as a fallback", () => {
    expect(infiltradoSecretView("Palavra antiga", "infiltrado")).toEqual({ role: "infiltrado", word: null, contextHint: null });
  });
});
