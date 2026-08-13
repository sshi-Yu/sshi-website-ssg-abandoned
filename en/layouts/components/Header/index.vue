<script setup>
import Dropdown from './Dropdown.vue'
import { Close, Search } from '@element-plus/icons-vue'
import { ElIcon } from 'element-plus';
import "element-plus/es/components/icon/style/css"
import SearchComponent from '@/components/Search/index.vue'

const route = useRoute();

const props = defineProps({
    tabs: {
        type: Array,
        default: () => []
    },
    proList: {
        type: Array,
        default: () => []
    },
    soList: {
        type: Array,
        default: () => []
    },
    aboutList: {
        type: Array,
        default: () => []
    },
})

const topTabs = ref([
    {
        menu: "Products",
    },
    {
        menu: "Solution"
    },
    {
        menu: "Abouts"
    }
]);
const routerName = ref("");

const isShowAsideNav = ref(false);
const handleIsShowAsideNav = (state) => {
    isShowAsideNav.value = state;
}

const isShowSearch = ref(false);
const handleIsShowSearch = (state) => {
    // isShowSearch.value = state;
}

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
}

const checkedMenuId = ref("");
const handleCheckedMenuId = (id) => {
    checkedMenuId.value = id;
}

const routerToPage = (entity) => {
    checkedMenuId.value = entity.id;
    let queryData = {};
    router.push({
        path: routerName.value,
        query: queryData
    })
}

const toCNDomain = () => {
 location.href = "https://www.maxvision.com.cn";
}

topTabs.value = props.tabs;
if(currentHoverItemName.value){ // 如果当菜单数据还未加载完成鼠标就移入header时，当数据加载完成后根据hover的选项渲染菜单
    const tmp = props.tabs.find(i => i.menu === currentHoverItemName.value);
    handleDropdownCon(tmp);
}

watch(
    () => route.path,
    (newVal) => {
        if (newVal === ("/")) {
            handleCheckedMenuId("Home");    
        }
        if (newVal.includes("product")) {
            handleCheckedMenuId("Products");
        }
        if (newVal.includes("solution")) {
            handleCheckedMenuId("Solution");
        }
        if (newVal.includes("profile") || newVal.includes("join") || newVal.includes("news") || newVal.includes("investor") || newVal.includes("job")) {
            handleCheckedMenuId("Abouts");
        }

    },
    {
        deep: true,
        immediate: true
    }
);

</script>

<template>
    <header id="header" class="relative w-full flex justify-between items-center py-3 px-3 xl:px-12 border-b-2">
        <div class="logo w-44 xl:w-72">
            <nuxt-link to="/"><img class="w-full" src="../../../assets/img/logo@2x.png" alt=""></nuxt-link>
        </div>
        <nav class="tab flex-1 max-w-[1480px] pl-[120px] mx-auto h-full hidden xl:block">
            <ul class="flex justify-start h-full text-lg">
                <li @click.stop="handleCheckedMenuId('Home')"
                    :class="[checkedMenuId == 'Home' ? 'text-[#225195] font-semibold' : 'text-[#181818]']" class=" mx-4 text-lg px-1 
                                                hover:cursor-pointer self-center hover:text-[#225195]">
                    <nuxt-link to="/">Home</nuxt-link>
                </li>
                <li @click=" handleCheckedMenuId(i.menu)" @mouseenter="handleDropdownCon(i)"
                    v-for="i in topTabs" class=" mx-4 text-lg px-1 cursor-pointer self-center hover:text-[#225195]"
                    :class="[checkedMenuId == i.menu ? 'text-[#225195] font-semibold' : 'text-[#181818]']">
                    <nuxt-link :to="i.route">{{ i.menu }}</nuxt-link>
                </li>
            </ul>
            <Dropdown v-show="isShowDropdown" :det="currentDropdownCon" :router-name="routerName"
                @mouseOut="handleDropdownCon" />

        </nav>
        <div class="r flex items-center">
            <!-- <div class="icon-search mr-10 cursor-pointer">
                <el-icon @mouseenter="handleDropdownCon(false)"
                    class="el-input__icon cursor-pointer text-2xl flex items-center">
                    <search @click="handleIsShowSearch(true)" v-show="!isShowSearch" />
                    <close @click="handleIsShowSearch(false)" v-show="isShowSearch" />
                </el-icon>
            </div> -->
            <div class="flex">
                <div class="lang -ml-2 mr-5 md:mx-0 flex items-center cursor-pointer" @click="toCNDomain">
                    <!-- <div class="icon w-6 h-6 overflow-hidden mr-2">
                                                            <img class="w-full h-full" src="../..//assets/img/translate.png" alt="">
                                                        </div> -->
                    CN
                    <div class="icon w-2 h-3 overflow-hidden ml-5 rotate-90">
                        <img class="w-full h-full"
                            src="https://0.rc.xiniu.com/g4/M00/30/8E/CgAG0mHL5y2AQBIJAAAE9SRJCMU835.png" alt="">
                    </div>
                </div>
                <div @click="handleIsShowAsideNav(true)"
                    class="open-aside-nav w-8 md:w-10 xl:w-12 h-8 md:h-10 xl:h-12 overflow-hidden xl:hidden">
                    <img class="w-full h-full" src="@/assets/img/open-menu.png" alt="">
                </div>

            </div>
        </div>
        <transition name="aside-nav-slide">
            <AsideNav @hidden="handleIsShowAsideNav" @change-domain="toCNDomain" v-if="isShowAsideNav"
                :nav-tabs="topTabs" />
        </transition>
        <!-- <transition name="search-slide">
            <div v-show="isShowSearch"
                class="search-wrap absolute top-full w-full h-36 left-0 overflow-hidden drop-shadow-md border-t z-10">
                <SearchComponent @close="handleIsShowSearch" />
            </div>
        </transition> -->
    </header>
</template>

<style scoped lang='scss'>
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
    transition: all .3s ease-in;
}
</style>