<template>
    <div>
        <h1>Produto ID: {{ $route.params.id }}</h1>
        <button @click="voltar">Voltar para produtos</button>
    </div>
</template>

<script>
export default{
    methods:{
        voltar(){
            this.$router.push('/produtos') // navegação programática
        }
    }
}
</script>