<template>
  <div>
    <h2>Users</h2>

    <!-- Loading -->
    <p v-if="loading">Loading users...</p>

    <!-- Error -->
    <p v-if="error" style="color: red;">{{ error }}</p>

    <!-- Lista de usuários -->
    <ul v-if="!loading && !error">
      <li v-for="user in users" :key="user.id">
        {{ user.name }}
      </li>
    </ul>

    <hr>

    <h3>Add new user</h3>

    <input v-model="newUser" placeholder="User name" />
    <button @click="createUser" :disabled="loadingAdd">Add</button>

    <p v-if="loadingAdd">Sending...</p>
    <p v-if="errorAdd" style="color: red;">{{ errorAdd }}</p>
  </div>
</template>

<script>
import UserService from "../services/UserService";

export default {
  data() {
    return {
      users: [],
      newUser: "",
      loading: false,
      loadingAdd: false,
      error: null,
      errorAdd: null,
    };
  },

  mounted() {
    this.loadUsers();
  },

  methods: {
    async loadUsers() {
      this.loading = true;
      this.error = null;

      try {
        const response = await UserService.getUsers();
        this.users = response.data;
      } catch (err) {
        this.error = "Failed to load users.";
      } finally {
        this.loading = false;
      }
    },

    async createUser() {
      if (!this.newUser.trim()) return;

      this.loadingAdd = true;
      this.errorAdd = null;

      try {
        const response = await UserService.addUser({
          name: this.newUser
        });

        this.users.push(response.data);
        this.newUser = "";
      } catch (err) {
        this.errorAdd = "Failed to add the user.";
      } finally {
        this.loadingAdd = false;
      }
    }
  }
};
</script>
