<template>
  <div>
    <h1>Home</h1>
    <UserList />
    <CounterA />
  </div>
</template>

<script>
import UserList from "../components/UserList.vue";

export default {
  components: {
    UserList
  }
};
</script>

<script setup>
import CounterA from "@/components/CounterA.vue";

</script>