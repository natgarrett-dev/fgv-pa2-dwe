<template>
  <div>
    <h2>Counter B</h2>

    <p>Value: {{ counter.counter }}</p>

    <button @click="counter.increment">Increment</button>
  </div>
</template>

<script setup>
import { useCounterStore } from "../stores/counterStore";

const counter = useCounterStore();
</script>
