import { describe, it, expect } from "vitest";
import { produitLePlusConsomme } from "../src/services/statsService.js";

describe("Statistiques", () => {
  it("produitLePlusConsomme retourne 'Pomme'", () => {
    const result = produitLePlusConsomme(["Pomme", "Poire", "Pomme"]);
    expect(result).toBe("Pomme");
  });
});
