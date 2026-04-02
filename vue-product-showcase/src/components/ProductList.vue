<template>
  <div style="padding: 0 20px; max-width: 1200px; margin: 0 auto;">
    <h2 style="text-align: center; margin-bottom: 20px; color: var(--el-text-color-primary);">Catálogo de Productos</h2>

    <div style="margin-bottom: 30px; text-align: center; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;">
      <el-button @click="setCategoria('')">Todos</el-button>
      <el-button type="primary" plain @click="setCategoria('beauty')">Belleza</el-button>
      <el-button type="success" plain @click="setCategoria('fragrances')">Perfumes</el-button>
      <el-button type="warning" plain @click="setCategoria('furniture')">Muebles</el-button>
      <el-button type="danger" plain @click="setCategoria('groceries')">Supermercado</el-button>
      <el-button type="info" plain @click="setCategoria('prueba-vacio')">Prueba Vacío</el-button>
    </div>

    <el-alert v-if="loading" title="Cargando productos desde Vuex..." type="info" show-icon :closable="false" style="margin-bottom: 20px;" />
    <el-alert v-if="error" :title="error" type="error" show-icon :closable="false" style="margin-bottom: 20px;" />
    
    <el-empty v-if="!loading && !error && productosFiltrados.length === 0" description="No hay productos en esta categoría." />

    <el-row :gutter="20" v-if="!loading && !error">
      <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="producto in productosFiltrados" :key="producto.id">
        <ProductCard :product="producto" />
      </el-col>
    </el-row>
  </div>
</template>

<script>
/* eslint-disable */
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex';
import ProductCard from './ProductCard.vue';
export default {
  name: 'ProductList',
  components: {
    ProductCard
  },
  computed: {
    ...mapState('productos', ['loading', 'error']),
    ...mapState('filtros', ['categoriaSeleccionada']),
    ...mapGetters('productos', ['productosFiltrados'])
  },
  methods: {
    ...mapActions('productos', ['fetchProducts']),
    ...mapMutations('filtros', { setCategoria: 'SET_CATEGORIA' })
  },
  mounted() {
    this.fetchProducts();
  }
}
</script>