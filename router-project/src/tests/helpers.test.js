import { somar, validarEmail } from "../src/utils/helpers";

describe("Funções utilitárias", () => {
  test("somar(a, b)", () => {
    expect(somar(2, 3)).toBe(5);
    expect(somar(-1, 1)).toBe(0);
  });

  test("validarEmail(email)", () => {
    expect(validarEmail("teste@gmail.com")).toBe(true);
    expect(validarEmail("email_invalido")).toBe(false);
  });
});
