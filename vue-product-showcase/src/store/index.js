/* eslint-disable */
import { createStore } from 'vuex'
import axios from 'axios'

// PRODUCTOS
const productos = {
  namespaced: true,
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),
  mutations: {
    SET_PRODUCTS(state, products) { state.items = products },
    SET_LOADING(state, status) { state.loading = status },
    SET_ERROR(state, error) { state.error = error }
  },
  actions: {
    async fetchProducts({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const response = await axios.get('https://dummyjson.com/products')
        commit('SET_PRODUCTS', response.data.products)
      } catch (error) {
        commit('SET_ERROR', 'Hubo un problema al cargar los datos.')
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },
  getters: {
    productosFiltrados: (state, getters, rootState) => {
      const categoria = rootState.filtros.categoriaSeleccionada
      if (!categoria) return state.items
      return state.items.filter(p => p.category === categoria)
    }
  }
}

// FILTROS
const filtros = {
  namespaced: true,
  state: () => ({
    categoriaSeleccionada: ''
  }),
  mutations: {
    SET_CATEGORIA(state, categoria) {
      state.categoriaSeleccionada = categoria
    }
  }
}

// FAVORITOS
const favoritos = {
  namespaced: true,
  state: () => ({
    items: [] 
  })
}
export default createStore({
  modules: {
    productos,
    filtros,
    favoritos
  }
})