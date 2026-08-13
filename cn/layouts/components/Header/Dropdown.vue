<script setup>
import { html_to_text } from "../../../utils/htmlToText";

import Support from './component/support/index.vue'

const props = defineProps({
  det: {
    type: Object,
    default: () => [],
  },
  routerName: {
    type: String,
    default: "",
  },
});

const menus = ref([]);
const secMenus = ref([]);
const trdMenus = ref([]);
const products = ref([]);
const scenarios = ref([]);
const imgUrl = ref("");
const currentCheckedMenu = ref({});
const currentCheckedSecMenu = ref({});
const currentCheckedTrdMenu = ref({});

watch(
  () => props.det,
  (newV) => {
    console.log(newV);
    if (Array.isArray(newV) && newV.length > 0) {
      // console.log(newV);
      if (newV[0].parentId == 20000) {
        handleSecMenus(newV);
        menus.value = [
          {
            menu: "行业方案",
            childrenMenus: newV,
            id: +new Date(),
          },
        ];
        currentCheckedMenu.value = newV[0];
        return;
      }
      if (newV[0].parentId == 30000) {
        handleSecMenus(newV);
        menus.value = [
          {
            menu: "关于盛视",
            childrenMenus: newV,
            id: "about",
          },
        ];
        currentCheckedMenu.value = newV[0];
        return;
      }
      menus.value = newV;
      currentCheckedMenu.value = newV[0];
      return;
    }
    currentCheckedMenu.value = newV;
  }
);
watch(menus, (newV) => {
  currentCheckedMenu.value = {};
  if (newV.length > 0 && newV[0]?.childrenMenus.length > 0)
    handleSecMenus(newV[0]?.childrenMenus);
  else handleSecMenus([]);
});
watch(secMenus, (newV) => {
  if (newV.length > 0 && newV[0]?.childrenMenus && newV[0].scenarioList) {
    handleTrdMenus(newV[0]?.childrenMenus, newV[0].scenarioList);
  } else handleTrdMenus([]);
});
watch(trdMenus, (newV) => {
  if (newV.length > 0 && newV[0].productList.length > 0)
    handleProducts(newV[0].productList);
  else handleProducts([]);
});

const handleSecMenus = (menus, rowId) => {
  if (Array.isArray(menus) && menus.length > 0) {
    secMenus.value = menus.sort((i, j) => i.order - j.order);
    currentCheckedSecMenu.value = menus[0];
    return;
  }
};
let timer2 = null;
const handleTrdMenus = (menus, scenarioList, row) => {
  if (timer2) {
    clearTimeout(timer2);
  }
  timer2 = setTimeout(() => {
    timer2 = null;

    if (Array.isArray(menus)) {
      trdMenus.value = menus.sort((i, j) => i.order - j.order);
      scenarios.value = scenarioList;
      currentCheckedTrdMenu.value = menus[0] || scenarioList[0];
      row && handleCheckedSecMenu(row);
      return;
    }
  }, 300);
};

let timer3 = null;
const handleProducts = (productList, scenarioList, pro) => {
  if (timer3) {
    clearTimeout(timer3);
  }
  timer3 = setTimeout(() => {
    timer3 = null;

    productList && (products.value = productList);
    scenarioList && (scenarios.value = scenarioList);
    pro && handleCheckedTrdMenu(pro);
  }, 300);
};
const removeTimer = () => {
  if (timer2) {
    clearTimeout(timer2);
  }
  if (timer3) {
    clearTimeout(timer3);
  }
};
const handleCheckedMenu = (menu) => {
  currentCheckedMenu.value = menu;
};
const handleCheckedSecMenu = (menu) => {
  currentCheckedSecMenu.value = menu;
};
const handleCheckedTrdMenu = (menu) => {
  currentCheckedTrdMenu.value = menu;
};

const emit = defineEmits(["mouseIn", "mouseOut"]);
const handleMouseIn = () => {
  emit("mouseIn");
};
const handleMouseOut = () => {
  emit("mouseOut", undefined);
};

const routerTo = async (queryData) => {
  await navigateTo({
    path: props.routerName,
    query: queryData,
  });
  handleMouseOut();
};

const generateTopLevelRoutePath = (entity) => {
  if (props.routerName.includes("productClass"))
    return `/productClass/1/8/1/${entity.id}/${entity?.childrenMenus[0].id}`;
  if (props.routerName.includes("solutionClass"))
    return `/solutionClass/1/8/1/${entity?.childrenMenus[0].id}`;
  if (props.routerName.includes("profile")) return `/profile`;
};

const generateSecLevelRoutePath = (entity) => {
  if (props.routerName.includes("productClass"))
    return `/productClass/1/8/1/${currentCheckedMenu.value?.id}/${entity.id}`;
  if (props.routerName.includes("solutionClass"))
    return `/solutionClass/1/9/1/${entity.id}`;
  if (entity.route.includes("newsClass"))
    return `/newsClass/${entity?.childrenMenus[0].id}/1/9`;
  return entity.route;
};

const generateTirLevelRoutePath = (entity) => {
  if (props.routerName.includes("productClass"))
    return `/productList/${entity.id}/1/8`;

  if (entity.route.includes("newsClass"))
    return `/newsClass/${entity.id}/1/9`;

  return `${entity.route ||
    trdMenus.value.find((i) => i.id === currentCheckedTrdMenu.value?.id).route
    }`;
};

const generateDetailPageRoutePath = (entity) => {
  if (props.routerName.includes("productClass"))
    return `/productDetail/${entity.id}`;
  if (props.routerName.includes("solutionClass"))
    return `/solutionDetail/${entity.id}`;
};

watch(
  () => useRoute().path,
  (newV) => {
    handleMouseOut();
  },
  {
    deep: true,
  }
);

onMounted(() => {
  imgUrl.value = getImage();
});
</script>

<template>
  <div class="absolute left-0 z-30 w-full border-t shadow-sm top-nav-dropdown top-full">
    <div @mouseleave="handleMouseOut" class="dropdown-wrap h-[660px] bg-white overflow-hidden"
      style="border-bottom: 1px solid #e5e7eb">
      <div v-if="!routerName.includes('support')" class="dropdown-con w-[1280px] h-full mx-auto my-0 pb-3">
        <div class="sup-title">
          <ul class="flex h-[70px] mt-5 mb-4 items-center">
            <nuxt-link :to="generateTopLevelRoutePath(sup)" v-for="(sup, index) in menus">
              <li :class="[currentCheckedMenu?.id == sup.id && 'text-[#174A92]']" :style="{
                color:
                  !currentCheckedMenu?.id && index == 0
                    ? '#174A92'
                    : currentCheckedMenu?.id == sup.id
                      ? '#174A92'
                      : '',
              }" @mouseenter="
                () => {
                  handleSecMenus(sup?.childrenMenus);
                  handleCheckedMenu(sup);
                }
              "
                class="text-[24px] text-[#181818] mx-[37px] first-of-type:ml-[14px] cursor-pointer hover:text-[#174A92] font-semibold">
                {{ sup.menu }}
              </li>
            </nuxt-link>
          </ul>
        </div>
        <div v-show="secMenus && secMenus.length > 0" class="flex pb-10 mb-3 det" style="height: calc(100% - 3.75rem)">
          <div class="sec-title w-[350px] pr-8 border-r border-[#efefef] overflow-y-auto">
            <ul>
              <li @mouseenter="
                handleTrdMenus(sec?.childrenMenus, sec?.scenarioList, sec)
                " @mouseleave="removeTimer" :class="[
                  currentCheckedSecMenu?.id == sec.id
                    ? 'bg-[#efefef] text-[#333] font-semibold'
                    : 'text-[#77777A]',
                ]" v-for="sec in secMenus" class="">
                <nuxt-link
                  class="flex justify-between leading-[50px] h-[50px] cursor-pointer hover:font-semibold mb-3 px-3 text-lg hover:bg-[#efefef] hover:text-[#333] text-ellipsis"
                  :to="generateSecLevelRoutePath(sec)">
                  <div class="w-11/12 label">{{ sec.menu }}</div>
                  <div v-show="currentCheckedSecMenu?.id == sec.id" class="self-center icon">
                    <img src="https://0.rc.xiniu.com/g4/M00/30/4A/CgAG0mHKzZKAUF7FAAAEK-ZV2TQ848.png" alt="" />
                  </div>
                </nuxt-link>
              </li>
            </ul>
          </div>
          <div v-show="trdMenus && trdMenus.length > 0" class="thr-title w-[350px] pl-8 pr-3">
            <ul>
              <nuxt-link :to="generateTirLevelRoutePath(thr)" v-for="thr in trdMenus">
                <li @mouseenter="
                  handleProducts(thr.productList, thr.scenarioList, thr)
                  " @mouseleave="removeTimer"
                  class="flex justify-between h-[50px] leading-[50px] cursor-pointer px-2 hover:bg-[#efefef] text-lg hover:text-[#333] hover:font-semibold text-ellipsis overflow-hidden whitespace-nowrap"
                  :class="[
                    currentCheckedTrdMenu?.id == thr.id
                      ? 'bg-[#efefef] text-[#333] font-semibold'
                      : 'text-[#77777A]',
                  ]">
                  <div class="overflow-hidden label text-ellipsis whitespace-nowrap">
                    {{ thr.menu }}
                  </div>
                  <div v-show="currentCheckedTrdMenu?.id == thr.id" class="self-center icon">
                    <img src="https://0.rc.xiniu.com/g4/M00/30/4A/CgAG0mHKzZKAUF7FAAAEK-ZV2TQ848.png" alt="" />
                  </div>
                </li>
              </nuxt-link>
            </ul>
          </div>
          <div v-show="products.length > 0 || scenarios.length > 0"
            class="det-about w-[400px] px-1 h-full overflow-y-auto border-[#d8d8d8]">
            <ul>
              <nuxt-link :to="generateDetailPageRoutePath(pro)" v-if="products && products.length > 0"
                v-for="pro in products">
                <li class="product h-[100px] cursor-pointer border-b border-[#d8d8d8] flex text-sm p-1">
                  <div class="lf pro-pre h-full w-[115px]">
                    <img class="object-cover w-full h-full" :src="getImage(pro.smallImage)" alt="" />
                  </div>
                  <div class="flex-1 px-3 overflow-hidden rg info">
                    <div
                      class="pro-name hover:text-[#225195] text-lg text-[#333] w-full h-10 leading-10 text-ellipsis overflow-hidden whitespace-nowrap">
                      {{ pro.productName }}
                    </div>
                    <div class="pro-intro text-[13px] text-[#77777a]">
                      {{ html_to_text(pro.explain) }}
                    </div>
                  </div>
                </li>
              </nuxt-link>

              <nuxt-link :to="generateDetailPageRoutePath(scenario)" v-if="scenarios && scenarios.length > 0"
                v-for="scenario in scenarios">
                <li class="product cursor-pointer h-[100px] flex text-sm p-1">
                  <div class="lf pro-pre overflow-hidden w-[115px]">
                    <img class="object-cover w-full h-full" :src="getImage(scenario.image)" alt="" />
                  </div>
                  <div class="flex-1 px-3 overflow-hidden rg info">
                    <div
                      class="pro-name hover:text-[#225195] text-lg text-[#333] w-full h-10 leading-10 text-ellipsis overflow-hidden whitespace-nowrap">
                      {{ scenario.title }}
                    </div>
                    <div class="pro-intro text-[13px] text-[#77777a]">
                      {{ html_to_text(scenario.detail) }}
                    </div>
                  </div>
                </li>
              </nuxt-link>
            </ul>
          </div>
          <div v-show="trdMenus.length == 0 ||
            (scenarios.length == 0 && products.length == 0)
            " class="pl-3 mansion">
            <img src="https://0.rc.xiniu.com/g4/M00/38/36/CgAG0mHyBHaAdqbaAABHSG7v9QI051.jpg" alt="" />
          </div>
        </div>
      </div>

      <div v-else>
        <Support :data="det" />
      </div>
    </div>
    <!-- <div class="flex-1 mask"></div> -->
  </div>
</template>

<style scoped lang="scss">
.mask {
  background-color: rgba(200, 200, 200, 0.5);
}

.top-nav-dropdown {
  height: calc(100vh - 5rem);
}

.pro-intro {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

@media (min-width: 1280px) {
  .top-nav-dropdown {
    height: calc(100vh - 7rem);
  }
}
</style>
