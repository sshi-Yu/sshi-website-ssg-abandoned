<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:00:52
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-17 17:17:14
 * @FilePath: \ssr-maxvision.com\layouts\default.vue
-->
<script setup>
import Header from "./components/Header/index.vue";
import Main from "./components/Main/index.vue";
import Footer from "./components/Footer/index.vue";
import DataSecurityPopup from "~/components/DataSecurityPopup/index.vue";
import { useIsOnMobile } from "~/composables/isOnMobile";

const { ssrContext } = useNuxtApp();
const menuTreeStore = useMenuTreeStore();

const topTabs = ref([]);
const resp = await Promise.all([
  await getProductTreeNavData(),
  await getSolutionTreeNavData(),
  // await getServiceTreeNavData(),
  await getAboutTreeNavData(),
]);

const tmpArr = [];
for (const data of resp) {
  tmpArr.push(data.value.response[0]);
}

topTabs.value = tmpArr;
if (!ssrContext) sessionStorage.setItem("routes", JSON.stringify(tmpArr));

menuTreeStore.value = topTabs.value;

onMounted(() => {
  window.addEventListener("scroll", () => {
    if (document.documentElement.scrollTop > 100)
      isShowReturnToTopBtn.value = true;
    else isShowReturnToTopBtn.value = false;
  });

  useIsOnMobile().value = window.innerWidth < 768;
});

const svgColor = ref("#fff");
const isShowReturnToTopBtn = ref(false);
const returnToTop = () => {
  window.scrollTo(0, 0);
};
</script>

<template>
  <div class="layout">
    <Header ref="headerRef" :tabs="topTabs" />
    <Main />
    <Footer :tabs="topTabs" />
    <div v-show="isShowReturnToTopBtn" @click="returnToTop" @mouseenter="svgColor = '#ccc'"
      @mouseleave="svgColor = '#fff'"
      class="fixed w-12 h-12 rounded-full cursor-pointer scroll-to-top right-5 bottom-5 md:right-20 md:bottom-20 bg-zinc-200">
      <svg t="1676271776768" class="absolute w-1/2 -translate-x-1/2 -translate-y-1/2 icon left-1/2 top-1/2 h-1/2"
        viewBox="0 0 1223 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3451">
        <path
          d="M53.789 815.118c-32.483-31.901-32.483-83.711 0-115.612l499.355-490.855c32.483-32.017 85.108-32.017 117.708 0l499.355 490.855c16.183 15.951 24.334 36.908 24.334 57.863s-8.15 41.914-24.334 57.863c-32.483 32.017-85.225 32.017-117.708 0l-440.56-433.108-440.443 432.992c-32.483 32.017-85.225 32.017-117.708 0z"
          p-id="3452" :fill="svgColor"></path>
      </svg>
    </div>
    <DataSecurityPopup />
  </div>
</template>

<style scoped lang="scss"></style>
