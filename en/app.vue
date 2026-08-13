<script setup>

const crumbStore = useBreadcrumbsStore();

// router.afterEach((to, from, next) => {
//   window.scrollTo(0, 0);
// })

// crumbStore.$subscribe(() => {
//   // 持久化面包屑 map不能存入sessionStroage 故转成普通对象
//   const map = crumbStore._crumbs;
//   const tmpObj = [...map.entries()].reduce((obj, [key, value]) => (obj[key] = value, obj), {});
//   sessionStorage.setItem("crumbsStore", JSON.stringify(tmpObj));
// })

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
})

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Maxvision Technology Co. Ltd. ` : 'Maxvision Technology Co. Ltd. ';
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

.pagination-wrap {

  li,
  button {
    height: 45px !important;
    line-height: 45px !important;
    min-width: 45px !important;
    background-color: transparent !important;
  }

  button {
    i {
      font-size: 20px !important;
    }

    &:hover:not([disabled]) {
      background-color: #225195 !important;

      i {
        color: #fff;
      }
    }
  }

  li.is-active {
    background-color: #225195 !important;
  }
}
</style>