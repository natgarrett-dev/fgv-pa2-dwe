<script setup>
import { ref } from "vue";
import { somar, validarEmail } from "../utils/helpers";

const email = ref("");
const resultado = ref("");

function verificar() {
  if (validarEmail(email.value)) {
    resultado.value = "Email válido!";
  } else {
    resultado.value = "Email inválido!";
  }
}

const somaExemplo = somar(2, 3); // só para mostrar o uso
</script>

<template>
  <div>
    <h2>Email Checker</h2>
    <input v-model="email" placeholder="Digite um email" />
    <button @click="verificar">Verificar</button>

    <p>{{ resultado }}</p>

    <p>Exemplo de soma: {{ somaExemplo }}</p>
  </div>
</template>
