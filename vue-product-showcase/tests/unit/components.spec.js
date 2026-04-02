/* eslint-disable */
import { shallowMount } from '@vue/test-utils'
import ProductCard from '@/components/ProductCard.vue'
import ProductList from '@/components/ProductList.vue'
import { createStore } from 'vuex'

describe('Pruebas Unitarias del Proyecto', () => {
  it('Renderiza correctamente la información del producto en ProductCard', () => {
    const product = { title: 'Perfume Test', price: 50, category: 'fragrances' }
    const wrapper = shallowMount(ProductCard, { 
      props: { product } 
    })
    expect(wrapper.text()).toContain('Perfume Test')
    expect(wrapper.text()).toContain('50')
    expect(wrapper.text()).toContain('fragrances')
  })
  it('Muestra un mensaje de error en ProductList si la API falla', () => {
    const mockStore = createStore({
      modules: {
        productos: {
          namespaced: true,
          state: { loading: false, error: 'Error crítico de conexión' },
          getters: { productosFiltrados: () => [] },
          actions: { fetchProducts: jest.fn() }
        },
        filtros: {
          namespaced: true,
          state: { categoriaSeleccionada: '' },
          mutations: { SET_CATEGORIA: jest.fn() }
        }
      }
    })
    const wrapper = shallowMount(ProductList, {
      global: { plugins: [mockStore] }
    })
    expect(wrapper.text()).toContain('Error crítico de conexión')
  })
})