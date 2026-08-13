<script setup>
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";

const crumbStore = useBreadcrumbsStore();
const route = useRoute();
const menuTreeStore = useMenuTreeStore();

const productClass = ref();
productClass.value = menuTreeStore.value[0].childrenMenus
const banner = ref(
  "https://0.rc.xiniu.com/g4/M00/53/F1/CgAG0mKgZ7CAHPoVAAxV2wKeqLI565.jpg"
);
const m_banner =
  "https://0.rc.xiniu.com/g4/M00/53/F1/CgAG0mKgZ8CAU9BkAAgl8mokbzA579.jpg";

const reserveImg = ref(
  "https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg"
);

const pageNo = ref(1);
const pageSize = ref(8);
const total = ref(0);

const currentShowing = ref([]);
const checkedType = ref();

const subMenuCurrentCheckedId = ref();
const currentShowingSubMenu = ref({});

const resp = ref();

const tmpArr = [];
for (const topLevel of productClass.value) {
  for (const subLevel of topLevel.childrenMenus) {
    const data = await getProductTypeListByPage({
      menuId: subLevel.id,
      pageNo: 1,
      pageSize: 9999
    });
    tmpArr.push({
      type: topLevel.id,
      id: subLevel.id,
      data: data.value.response.records
    })
  }
}
resp.value = tmpArr;

if (productClass.value && !route.query.id) {
  handleProductsCurrentShowing(productClass.value[0].id);
}

function handleProductsCurrentShowing(typeId) {
  if (productClass.value) {
    checkedType.value = typeId;
    currentShowing.value = productClass.value.filter(i => (i.id == typeId))[0];
    handleSubMenuCurrentChecked(currentShowing.value.childrenMenus[0]);

    crumbStore.SET_CRUMBS_LV_2({
      label: currentShowing.value.menu,
      path: route.path,
      params: route.query
    }, false)
    crumbStore.SET_CRUMBS_LV_3({
      label: currentShowing.value.childrenMenus[0].menu,
    }, false)
  } else {
    setTimeout(() => {
      handleProductsCurrentShowing(typeId);
    }, 2000);
  }
};

async function getData(menuId, entity) {
  const records = resp.value.filter(i => (i.type == checkedType.value)).filter(i => i.id == menuId)[0].data;
  currentShowingSubMenu.value = records.slice((pageNo.value - 1) * pageSize.value, pageNo.value * pageSize.value);
  crumbStore.SET_CRUMBS_LV_2({
      label: currentShowing.value.menu,
      path: route.path,
      params: route.query
    }, false)
  crumbStore.SET_CRUMBS_LV_3({
    label: entity.menu,
  }, false)
  total.value = records.length;
};

function handleSubMenuCurrentChecked(entity) {
  subMenuCurrentCheckedId.value = entity.id;
  getData(entity.id, entity);
};

const routerToProductListPage = async (entity) => {
  await navigateTo({
    name: "productList",
    query: {
      id: entity.id,
      typeName: entity.menu,
    },
  });
};

// 当父级页面路由跳转携带了菜单id时，匹配显示对应的菜单
let timer = "";
const initPage = (type, id) => {
  if (type) {
    handleProductsCurrentShowing(type);
    return;
  }

  if (id) {
    if (productClass.value && productClass.value.length > 0) {
      if (timer) clearInterval(timer);
      const arr = productClass.value;
      for (let index = 0; index < arr.length; index++) {
        const tmpArr = arr[index].childrenMenus.filter(index => (index.id == id));
        if (tmpArr && tmpArr.length > 0) {
          checkedType.value = arr[index].id;
          currentShowing.value = arr[index];
          subMenuCurrentCheckedId.value = id;
          getData(id);
        }
      }
    } else {
      if (timer) clearInterval(timer);
      // 当初始化时菜单接口数据还未返回，轮询直到菜单数据返回
      timer = setInterval(() => {
        initPage(undefined, id)
      }, 300);
    }
  }
};

const handleSubMenuScroll = (state) => {
  const el = document.querySelector("#proList");

  if (!el) return;
  const displayWidth = el.clientWidth;
  const actualWidth = el.scrollWidth;

  if (state === "next") {
    if (actualWidth - displayWidth - el.scrollLeft >= 30) {
      el.scrollLeft = displayWidth;
    } else {
      el.scrollLeft = 0;
    }
  } else if (state === "prev") {
    if (actualWidth - el.scrollLeft >= 30) {
      el.scrollLeft = el.scrollLeft - displayWidth;
    } else {
      el.scrollLeft = 0;
    }
  }
};

watch(
  () => route.query,
  (newV) => {
    initPage(newV.type, newV.id);
  },
  {
    immediate: true,
    deep: true,
  }
);

watch(pageNo, (newV) => {
  getData(subMenuCurrentCheckedId.value);
});

definePageMeta({
  name: "productClass",
  path: "/productClass",
})

useHead({
  title: "Product Center",
})
</script>

<template>
  <div class="products-wrap">
    <div class="banner-wrap">
      <img :src="banner" class="w-full hidden sm:inline-block" alt="" />
      <img :src="m_banner" class="w-full sm:hidden inline-block h-56" alt="" />
    </div>
    <div class="tabs xl:h-28 xl:shadow-xl sticky top-0 bg-white z-10">
      <BreadCrumbs />

      <div class="tab-con h-full my-5 xl:h-auto xl:w-[1280px] md:my-0 mx-auto">
        <ul class="w-full h-full xl:mt-8 xl:h-auto flex justify-center items-center">
          <li v-if="productClass" v-for="i in productClass" @click="handleProductsCurrentShowing(i.id)"
            :class="[checkedType == i.id && 'text-[#225195] font-semibold']"
            class="mx-5 xl:mx-[52px] text-base text-center xl:text-[24px] hover:text-[#225195] cursor-pointer">
            {{ i.menu }}
          </li>
        </ul>
      </div>
    </div>
    <div class="pro-list bg-[#ececec] overflow-hidden">
      <div
        class="subMenu flex justify-between items-center xl:px-20 border-t xl:border-none border-t-[#c9c9c9] xl:my-5 md:w-[1280px] md:mx-auto">
        <div @click="handleSubMenuScroll('prev')" class="prev hidden xl:inline-block cursor-pointer">
          <img class="w-[24px] is-normal" src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGGAB6J_AAAKnvS8BVM757.png"
            alt="" />
          <img class="w-[24px] is-active hidden"
            src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGSAKcgfAAAKyOTMlp0039.png" alt="" />
        </div>
        <ul id="proList"
          class="w-full xl:w-[1000px] mx-auto flex justify-start flex-wrap xl:flex-nowrap xl:overflow-x-auto xl:text-lg pb-5 xl:pb-0 bg-white xl:bg-inherit">
          <li @click="handleSubMenuCurrentChecked(m)" :class="[
            subMenuCurrentCheckedId == m.id && 'text-[#225195] font-semibold',
          ]"
            class="w-1/3 xl:w-1/4 xl:last-of-type:mr-0 xl:first-of-type:ml-0 shrink-0 text-center px-2 my-[10px] xl:my-2 cursor-pointer hover:text-[#225195] text-ellipsis overflow-hidden whitespace-nowrap"
            v-for="m in currentShowing.childrenMenus.sort((i, j) => i.order - j.order)">
            {{ m.menu }}
          </li>
        </ul>
        <div @click="handleSubMenuScroll('next')" class="next hidden xl:inline-block cursor-pointer">
          <img class="w-[24px] is-normal" src="https://0.rc.xiniu.com/g4/M00/45/CB/CgAG0mJRRqOABUKUAAAEf2TVizg558.png"
            alt="" />
          <img class="w-[24px] is-active hidden"
            src="https://0.rc.xiniu.com/g4/M00/45/CB/CgAG0mJRRqaAPEfUAAAFk0AmlwE688.png" alt="" />
        </div>
      </div>
      <div class="w-full">
        <div
          class="list w-full xl:w-[1280px] h-full my-0 p-2 md:p-0 mx-auto grid gap-2 grid-cols-2 sm:grid-cols-3 xl:grid-cols-4">
          <div @click="routerToProductListPage(p)" v-for="p in currentShowingSubMenu"
            class="pro-item col-span-1 overflow-hidden bg-white" style="max-height: 325px">
            <div class="preview overflow-hidden">
              <img class="w-full object-fill" :src="p.coverImage ? getImage(p.coverImage) : reserveImg" alt="" />
            </div>
            <div class="pro-name h-[62px] flex items-center justify-center flex-col auto-rows-fr md:text-lg text-center">
              <p class="hover:text-[#004997] hover:font-semibold">
                {{ p.menu }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="pagination-wrap w-full overflow-hidden flex justify-center mt-5 mb-8 xl:mt-20 xl:mb-32">
        <el-pagination background layout="prev, pager, next" v-model:current-page="pageNo" :page-size="pageSize"
          :total="total" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
::-webkit-scrollbar {
  display: none;
}

.pro-item {
  cursor: pointer;

  &:hover {
    border: 1px solid #004997;

    .preview {
      img {
        transform: scale(1.1);
        transition: transform 0.6s;
      }
    }
  }
}

.pro-list {

  .prev,
  .next {
    &:hover {
      .is-normal {
        display: none;
      }

      .is-active {
        display: inline-block;
      }
    }
  }
}
</style>
