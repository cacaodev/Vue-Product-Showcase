<template>
  <header style="display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; border-bottom: 1px solid #dcdfe6; margin-bottom: 20px;">
    <h1 style="margin: 0; font-size: 1.5rem;">Vue Product Showcase</h1>
    <el-button @click="toggleTheme" type="info" plain>
      Tema Oscuro / Claro
    </el-button>
  </header>
</template>

<script>
/* eslint-disable */
export default {
  name: 'AppHeader',
  methods: {
    toggleTheme() {
      document.documentElement.classList.toggle('dark');
    }
  }
}
</script>