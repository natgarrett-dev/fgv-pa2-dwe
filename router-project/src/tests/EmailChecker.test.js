import { mount } from "@vue/test-utils";
import EmailChecker from "../src/components/EmailChecker.vue";

describe("EmailChecker Component", () => {
  test("mostra mensagem de email válido", async () => {
    const wrapper = mount(EmailChecker);

    await wrapper.find("input").setValue("teste@gmail.com");
    await wrapper.find("button").trigger("click");

    expect(wrapper.text()).toContain("Email válido!");
  });

  test("mostra mensagem de email inválido", async () => {
    const wrapper = mount(EmailChecker);

    await wrapper.find("input").setValue("aaa");
    await wrapper.find("button").trigger("click");

    expect(wrapper.text()).toContain("Email inválido!");
  });
});
