import { defineStore } from "pinia";

export const useCounterStore = defineStore("counter", {
  state: () => ({
    counter: Number(localStorage.getItem("counter")) || 0
  }),

  getters: {
    double: (state) => state.counter * 2,
    isEven: (state) => state.counter % 2 === 0
  },

  actions: {
    increment() {
      this.counter++;
      this.save();
    },
    decrement() {
      this.counter--;
      this.save();
    },
    reset() {
      this.counter = 0;
      this.save();
    },

    // Persistência
    save() {
      localStorage.setItem("counter", this.counter);
    }
  }
});
