// 引入全局样式
import "./styles/common.scss";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

//测试接口函数
import { getCategory } from "./apis/testAPI";
getCategory().then((res) => {
  console.log(res);
});

// 额外添加一个最简网络请求，便于在 Network 面板看到
fetch("https://httpbin.org/get")
  .then((r) => r.json())
  .then((data) => {
    console.log("httpbin GET:", data);
  })
  .catch((err) => console.error("httpbin error:", err));

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");
