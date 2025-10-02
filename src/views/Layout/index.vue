<script setup>
import LayoutNav from "@/views/Layout/component/LayoutNav.vue";
import LayoutHeader from "@/views/Layout/component/LayoutHeader.vue";
import LayoutFooter from "@/views/Layout/component/LayoutFooter.vue";
import Layoutfixed from "./component/Layoutfixed.vue";

// 引入导航列表数据管理
import { useCategoryStore } from "@/stores/category";
import { onMounted } from "vue";

const categoryStore = useCategoryStore();
onMounted(() => categoryStore.getCategory());
</script>

<template>
  <Layoutfixed />
  <LayoutNav />
  <LayoutHeader />
  <RouterView />
  <LayoutFooter />
</template>
