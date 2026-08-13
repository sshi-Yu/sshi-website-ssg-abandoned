<script setup>
import Dropdown from "./Dropdown.vue";
import { Close, Search } from "@element-plus/icons-vue";
import { ElIcon } from "element-plus";
import "element-plus/es/components/icon/style/css";
import SearchComponent from "@/components/Search/index.vue";

const route = useRoute();
const isOnMobile = useIsOnMobile();

const props = defineProps({
  tabs: {
    type: Array,
    default: () => [],
  },
  proList: {
    type: Array,
    default: () => [],
  },
  soList: {
    type: Array,
    default: () => [],
  },
  aboutList: {
    type: Array,
    default: () => [],
  },
});

const topTabs = ref([
  {
    menu: "产品中心",
  },
  {
    menu: "行业方案",
  },
  {
    menu: "服务支持",
  },
  {
    menu: "关于盛视",
  },
]);
const routerName = ref("");

const isShowAsideNav = ref(false);
const handleIsShowAsideNav = (state) => {
  isShowAsideNav.value = state;
};

const isShowSearch = ref(false);
const handleIsShowSearch = (state) => {
  // isShowSearch.value = state;
};

const currentDropdownCon = ref([]);
const isShowDropdown = ref(false);
const currentHoverItemName = ref(""); // 当前鼠标悬浮的项名称
const handleDropdownCon = (entity) => {
  if (entity) {
    currentHoverItemName.value = entity.menu;
    isShowDropdown.value = true;
    currentDropdownCon.value = entity?.childrenMenus || [];

    routerName.value = entity.route;
  } else {
    isShowDropdown.value = false;
  }
};

const checkedMenuId = ref("");
const handleCheckedMenuId = (id) => {
  checkedMenuId.value = id;
};

const toEnDomain = () => {
  // location.href = "https://www.maxvision.com.cn/ens";
  // location.href = "https://en.maxvision.com.cn/";
  window.open("https://en.maxvision.com.cn/", "_blank");
};

const toMaxtronicsDomain = () => {
  window.open("https://www.maxtronics.com", "_blank");
};

topTabs.value = props.tabs;
if (currentHoverItemName.value) {
  // 如果当菜单数据还未加载完成鼠标就移入header时，当数据加载完成后根据hover的选项渲染菜单
  const tmp = props.tabs.find((i) => i.menu === currentHoverItemName.value);
  handleDropdownCon(tmp);
}

const generateRoutePath = (menu) => {
  const prefix = menu.route;
  if (prefix.includes("productClass"))
    return `/productClass/1/${isOnMobile.value ? 6 : 8}/${menu.childrenMenus[0].childrenMenus.length}/${menu.childrenMenus[0].id}/${menu.childrenMenus[0].childrenMenus[0].id}`;

  if (prefix.includes("solutionClass"))
    return `/solutionClass/1/9/${menu.childrenMenus[0].scenarioList.length}/${menu.childrenMenus[0].id}`;

  if (prefix.includes("support"))
    return prefix + '/list' + '/tools' + '/1'

  if (prefix.includes("profile")) return `${menu.route}`;
};

watch(
  () => route.path,
  (newVal) => {
    if (newVal === "/") {
      handleCheckedMenuId("首页");
    }
    if (newVal.includes("product")) {
      handleCheckedMenuId("产品中心");
    }
    if (newVal.includes("solution")) {
      handleCheckedMenuId("行业方案");
    }
    if (newVal.includes("support")) {
      handleCheckedMenuId("服务支持");
    }
    if (
      newVal.includes("profile") ||
      newVal.includes("join") ||
      newVal.includes("news") ||
      newVal.includes("investor") ||
      newVal.includes("job")
    ) {
      handleCheckedMenuId("关于盛视");
    }
  },
  {
    deep: true,
    immediate: true,
  }
);
</script>

<template>
  <header id="header" class="relative flex items-center justify-between w-full px-3 py-3 border-b-2 xl:px-12">
    <div class="logo w-44 xl:w-72">
      <nuxt-link to="/"><img class="w-full" src="../../../assets/img/logo.png" alt="" /></nuxt-link>
    </div>
    <nav class="tab flex-1 max-w-[1480px] pl-[120px] mx-auto h-full hidden xl:block">
      <ul class="flex justify-start h-full text-lg">
        <li @click.stop="handleCheckedMenuId('首页')" :class="[
          checkedMenuId == '首页'
            ? 'text-[#225195] font-semibold'
            : 'text-[#181818]',
        ]" class="mx-4 text-lg px-1 hover:cursor-pointer self-center hover:text-[#225195]">
          <nuxt-link to="/">首页</nuxt-link>
        </li>
        <li @click="handleCheckedMenuId(i.menu)" @mouseenter="handleDropdownCon(i)" v-for="i in topTabs"
          class="mx-4 text-lg px-1 cursor-pointer self-center hover:text-[#225195]" :class="[
            checkedMenuId == i.menu
              ? 'text-[#225195] font-semibold'
              : 'text-[#181818]',
          ]">
          <nuxt-link :to="generateRoutePath(i)">{{ i.menu }}</nuxt-link>
        </li>
      </ul>
      <Dropdown v-show="isShowDropdown" :det="currentDropdownCon" :router-name="routerName"
        @mouseOut="handleDropdownCon" />
    </nav>
    <div class="flex items-center r">
      <!-- <div class="mr-10 cursor-pointer icon-search">
                <el-icon @mouseenter="handleDropdownCon(false)"
                    class="flex items-center text-2xl cursor-pointer el-input__icon">
                    <search @click="handleIsShowSearch(true)" v-show="!isShowSearch" />
                    <close @click="handleIsShowSearch(false)" v-show="isShowSearch" />
                </el-icon>
            </div> -->
      <div class="flex">
        <div class="flex items-center mr-5 -ml-2 cursor-pointer lang md:mx-0" @click="toEnDomain">
          <!-- <div class="w-6 h-6 mr-2 overflow-hidden icon">
                                                                                                <img class="w-full h-full" src="../../../../assets/img/translate.png" alt="">
                                                                                            </div> -->
          EN
          <div class="w-2 h-3 ml-5 overflow-hidden rotate-90 icon">
            <!-- <img class="w-full h-full" src="https://0.rc.xiniu.com/g4/M00/30/8E/CgAG0mHL5y2AQBIJAAAE9SRJCMU835.png"
              alt="" /> -->
          </div>
        </div>
        <div class="flex items-center mr-5 -ml-2 cursor-pointer lang md:mx-0" @click="toMaxtronicsDomain">
          <!-- <div class="w-6 h-6 mr-2 overflow-hidden icon">
                                                                                                <img class="w-full h-full" src="../../../../assets/img/translate.png" alt="">
                                                                                            </div> -->
          Maxtronics
          <div class="w-2 h-3 ml-5 overflow-hidden rotate-90 icon">
            <!-- <img class="w-full h-full" src="https://0.rc.xiniu.com/g4/M00/30/8E/CgAG0mHL5y2AQBIJAAAE9SRJCMU835.png"
              alt="" /> -->
          </div>
        </div>
        <div @click="handleIsShowAsideNav(true)"
          class="w-8 h-8 overflow-hidden open-aside-nav md:w-10 xl:w-12 md:h-10 xl:h-12 xl:hidden">
          <img class="w-full h-full" src="../../../assets/img/open-menu.png" alt="" />
        </div>
      </div>
    </div>
    <transition name="aside-nav-slide">
      <AsideNav @hidden="handleIsShowAsideNav" @change-domain="toEnDomain" v-if="isShowAsideNav" :nav-tabs="topTabs" />
    </transition>
    <!-- <transition name="search-slide">
            <div v-show="isShowSearch"
                class="absolute left-0 z-10 w-full overflow-hidden border-t search-wrap top-full h-36 drop-shadow-md">
                <SearchComponent @close="handleIsShowSearch" />
            </div>
        </transition> -->
  </header>
</template>

<style scoped lang="scss">
.search-slide-enter-from,
.search-slide-leave-to {
  transform: translateY(20px);
  height: 0;
}

.search-slide-enter-to,
.search-slide-leave-from {
  transform: translateY(0);
  height: 9rem;
}

.search-slide-enter-active,
.search-slide-leave-active {
  transition: all 0.3s ease-in;
}
</style>
