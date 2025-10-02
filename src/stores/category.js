import { ref } from "vue";
import { getCategoryAPI } from "@/apis/layout";
import { defineStore } from "pinia";

export const useCategoryStore = defineStore("category", () => {
  //导航列表数据管理
  const categoryList = ref([]);

  //state获取导航列表数据
  const getCategory = async () => {
    const res = await getCategoryAPI();
    categoryList.value = Array.isArray(res?.result) ? res.result : [];
  };

  return {
    categoryList,
    getCategory,
  };
});
