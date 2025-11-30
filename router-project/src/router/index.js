import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import ProdutosView from "@/views/ProdutosView.vue";
import ProdutoDetalhesView from "@/views/ProdutoDetalhesView.vue";
import SobreView from "@/views/SobreView.vue";

// Guardar de rota: validar ID:
function validarId(to, from, next){
    const id = Number(to.params.id)

    if(id >= 1 && id <= 10){
        next()
    } else {
        alert("Produto não encontrado :(")
        next('/produtos')
    }

}

const routes = [
    { 
        path:  '/',
        component: HomeView 
    },
    { 
        path:  '/produtos',
        component: ProdutosView
    },
    { 
        path:  '/produtos/:id', 
        component: ProdutoDetalhesView, 
        beforeEnter: validarId
    },
    { 
        path:  '/sobre',
        component: SobreView
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router