<template>
  <div>
    <h2>Counter A</h2>

    <p>Value: {{ counter.counter }}</p>
    <p>Double: {{ counter.double }}</p>
    <p>Status: {{ counter.isEven ? "Even" : "Odd" }}</p>

    <button @click="counter.increment">+</button>
    <button @click="counter.decrement">-</button>
    <button @click="counter.reset">Reset</button>
  </div>
</template>

<script setup>
import { useCounterStore } from "../stores/counterStore";

const counter = useCounterStore();
</script>