<template>
  <nav>
    <router-link to="/">Home</router-link>
    <router-link to="/produtos">Produtos</router-link>
    <router-link to="/sobre">Sobre</router-link>
  </nav>

  <router-view />
</template>

<style>
nav {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: #eee;
}

.router-link-active {
  font-weight: bold;
  color: blue;
}
</style>