<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-01 10:19:19
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-17 17:12:41
 * @FilePath: \ssr-maxvision.com\app.vue
-->
<script setup>

const crumbStore = useBreadcrumbsStore();

onBeforeMount(() => {
  const crumbStoreData = sessionStorage.getItem("crumbsStore");
  if (crumbStoreData) {
    const data = JSON.parse(crumbStoreData);
    for (const k in data) {
      crumbStore.init(k, data[k]);
    }
  } else {
    crumbStore.init();
  }
  document.addEventListener("selectstart", (e) => {
    e.preventDefault();
  })
  // let timer = null;
  // window.addEventListener("resize", () => {
  //   if (timer) clearTimeout(timer);
  //   timer = setTimeout(() => {
  //     location.reload();
  //   }, 1000)
  // })
})

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - 盛视科技股份有限公司` : '盛视科技股份有限公司';
  },
})
</script>

<template>
  <div>
    <NuxtLayout>
    </NuxtLayout>
  </div>
</template>
<style lang="scss">
#app {
  // overflow: hidden;
}

div {
  &::-webkit-scrollbar {
    width: 3px;
    height: 3px;
  }

  &::-webkit-scrollbar-thumb {
    // background-image: linear-gradient(to top, #ff0844 0%, #ffb199 100%);
    background: #ddd;
    border-radius: 4px;
    box-shadow: inset 2px 2px 2px hsl(0deg 0% 39% / 25%), inset -2px -2px 2px rgb(0 0 0 / 25%);
  }

  &::-webkit-scrollbar-track {
    border: none;
    border-radius: 3px;
    background-image: linear-gradient(to top, #ccc 0%, #eee 100%);
  }

  scroll-behavior: smooth;
}

* {
  scroll-behavior: smooth;
}

.anchor-tab-active {
  font-size: 24px;
  color: #225195 !important;
  font-weight: 600 !important;
}

.anchor-tab-deactive {
  color: #000 !important;
  font-weight: 400 !important;
}

p {
  line-height: 2em;
}


</style>