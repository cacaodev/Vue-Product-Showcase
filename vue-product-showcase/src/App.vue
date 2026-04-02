<template>
  <div id="app">
    <Header />
    <ProductList />
    <Footer />
  </div>
</template>

<script>
/* eslint-disable */
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ProductList from './components/ProductList.vue'

export default {
  name: 'App',
  components: {
    Header,
    Footer,
    ProductList
  }
}
</script>