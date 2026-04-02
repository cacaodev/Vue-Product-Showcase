<template>
  <el-card shadow="hover" style="margin-bottom: 20px; text-align: center; border-radius: 12px;">
    <img :src="product?.thumbnail" style="width: 100%; height: 180px; object-fit: contain; margin-bottom: 15px;" />
    <h4 style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0 0 10px 0;">
      {{ product?.title }}
    </h4>
    <p style="color: #909399; text-transform: capitalize; margin: 0 0 10px 0; font-size: 0.9rem;">
      {{ product?.category }}
    </p>
    <p style="font-size: 1.5rem; font-weight: bold; color: #409EFF; margin: 0 0 15px 0;">
      ${{ product?.price }}
    </p>
    <el-button type="primary" style="width: 100%; border-radius: 8px;">Añadir al Carrito</el-button>
  </el-card>
</template>

<script>
/* eslint-disable */
export default {
  name: 'ProductCard',
  props: {
    product: Object
  }
}
</script>