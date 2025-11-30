<template>
    <div>
        <h1>Lista de Produtos</h1>
        <ul>
            <li v-for="id in 10" :key="id">
                <router-link :to="`/produtos/${id}`">Produto {{ id }}</router-link>
            </li>
        </ul>
    </div>
</template>