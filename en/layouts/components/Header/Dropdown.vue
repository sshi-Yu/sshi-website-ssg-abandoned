<script setup>
import { html_to_text } from '~/utils/htmlToText'

const props = defineProps({
    det: {
        type: Object,
        default: () => []
    },
    routerName: {
        type: String,
        default: ""
    }
});

const menus = ref([]);
const secMenus = ref([]);
const trdMenus = ref([]);
const products = ref([]);
const scenarios = ref([]);
const imgUrl = ref("");
const currentCheckedMenuId = ref();
const currentCheckedSecMenuId = ref();
const currentCheckedTrdMenuId = ref();

watch(() => props.det, (newV) => {
    // console.log(newV);
    if (Array.isArray(newV) && newV.length > 0) {
        // console.log(newV);
        if (newV[0].parentId == 20000) {
            handleSecMenus(newV);
            menus.value = [
                {
                    menu: "Industry scheme",
                    childrenMenus: [],
                    id: "sol",
                }
            ]
            currentCheckedMenuId.value = newV[0].id;
            return;
        }
        if (newV[0].parentId == 30000) {
            handleSecMenus(newV);
            menus.value = [
                {
                    menu: "About us",
                    childrenMenus: [],
                    id: "about",
                }
            ]
            currentCheckedMenuId.value = newV[0].id;
            return;
        }
        menus.value = newV;
        // currentCheckedMenuId.value = newV[0].id;
        return;
    }
    currentCheckedMenuId.value = newV.id;
})
watch(menus, (newV) => {
    checkedTopLvId.value = null

    if (newV.length > 0 && newV[0].childrenMenus.length > 0) handleSecMenus(newV[0].childrenMenus);
    else handleSecMenus([]);
})
watch(secMenus, (newV) => {
    if (newV.length > 0 && newV[0].childrenMenus && newV[0].scenarioList) {
        handleTrdMenus(newV[0].childrenMenus, newV[0].scenarioList);
    }
    else handleTrdMenus([]);
})
watch(trdMenus, (newV) => {
    if (newV.length > 0 && newV[0].productList.length > 0) handleProducts(newV[0].productList);
    else handleProducts([]);
})

const handleSecMenus = (menus, rowId) => {
    if (Array.isArray(menus) && menus.length > 0) {
        secMenus.value = menus.sort((i, j) => i.order - j.order);
        currentCheckedSecMenuId.value = menus[0].id;
        return;
    }
}
let timer2 = null
const handleTrdMenus = (menus, scenarioList, rowId) => {
    if (timer2) {
        clearTimeout(timer2);
    }
    timer2 = setTimeout(() => {
        timer2 = null;

        if (Array.isArray(menus)) {
            trdMenus.value = menus.sort((i, j) => i.order - j.order);
            scenarios.value = scenarioList;
            currentCheckedTrdMenuId.value = menus[0]?.id || scenarioList[0]?.id;
            rowId && handleCheckedSecMenuId(rowId)
            return;
        }
    }, 300)
}

let timer3 = null
const handleProducts = (productList, scenarioList, id) => {
    if (timer3) {
        clearTimeout(timer3);
    }
    timer3 = setTimeout(() => {
        timer3 = null;

        productList && (products.value = productList);
        scenarioList && (scenarios.value = scenarioList);
        id && handleCheckedTrdMenuId(id)
    }, 300)

}
const removeTimer = () => {
    if (timer2) {
        clearTimeout(timer2);
    }
    if (timer3) {
        clearTimeout(timer3);
    }
}
const handleCheckedMenuId = (id) => {
    currentCheckedMenuId.value = id;
}
const handleCheckedSecMenuId = (id) => {
    currentCheckedSecMenuId.value = id;
}
const handleCheckedTrdMenuId = (id) => {
    currentCheckedTrdMenuId.value = id;
}

const emit = defineEmits(["mouseIn", "mouseOut"]);
const handleMouseIn = () => {
    emit("mouseIn");
}
const handleMouseOut = () => {
    emit("mouseOut", undefined);
}

const routerTo = async (queryData) => {
    await navigateTo({
        path: props.routerName,
        query: queryData
    })
    handleMouseOut();
}

const checkedTopLvId = ref("");
const handleCheckedTopId = (id) => {
    checkedTopLvId.value = id;
}

const handleTopLevelRouterData = (entity) => {
    sessionStorage.setItem("checkedTopLvId", checkedTopLvId.value);
    routerTo({
        type: entity.id
    })
}

const handleSecLevelRouterData = async (entity) => {
    if (entity.route && entity.route.indexOf(":") >= 0) { // 传参
        const path = entity.route.substring(entity.route.indexOf("/"), entity.route.lastIndexOf(":"));
        // console.log(path);
        const queryData = entity.id;
        await navigateTo({
            path,
            query: {
                id: queryData
            }
        })
        handleMouseOut();
        return;
    }
    if (entity.route && entity.route.indexOf("/") >= 0) {
        await navigateTo({
            path: entity.route
        })
        handleMouseOut();
        return;
    }
    routerTo({
        id: entity.id
    })
}

const handleTrdLevelRouterData = async (entity) => {
    if (entity.isFrame === "Y") {
        window.location.href = entity.frameUrl;
        return;
    }
    const r = entity.route;
    if (r && r.indexOf("/") >= 0) {

        if (r && r.indexOf(":") >= 0) { // 传参
            const path = r.substring(r.indexOf("/"), r.lastIndexOf(":"));
            // console.log(path);
            const queryData = entity.id;
            await navigateTo({
                path,
                query: {
                    id: queryData
                }
            })
            handleMouseOut();
            return;
        }

        let path = r;
        if (r.lastIndexOf("#") >= 0) { // 路由跳转后锚点定位
            path = r.substring(r.indexOf("/"), r.lastIndexOf("#"))
            sessionStorage.setItem("anchor", r.substring(r.lastIndexOf("#")));
        }
        await navigateTo({
            path
        })
        handleMouseOut();
        return;
    }

    await navigateTo({
        name: "productList",
        query: {
            id: entity.id,
            typeName: entity.menu
        }
    })
    handleMouseOut();
}

const routerToDetailPage = async (routeName, id) => {
    await navigateTo({
        name: routeName,
        query: {
            id
        }
    })
    handleMouseOut();
}

onMounted(() => {
    imgUrl.value = getImage();

    if (sessionStorage.getItem("checkedTopLvId")) {
        checkedTopLvId.value = sessionStorage.getItem("checkedTopLvId");
    }
})
</script>

<template>
    <div class="top-nav-dropdown absolute top-full left-0 w-full border-t shadow-sm z-30">
        <div @mouseleave="handleMouseOut" class="dropdown-wrap h-[660px] bg-white overflow-hidden"
            style="border-bottom: 1px solid #e5e7eb;">
            <div class="dropdown-con w-[1280px] h-full mx-auto my-0 pb-3">
                <div class="sup-title">
                    <ul class="flex h-[70px] mt-5 mb-4 items-center">
                        <li @click="handleTopLevelRouterData(sup)"
                            :class="[currentCheckedMenuId == sup.id && 'text-[#174A92]']"
                            :style="{ color: !checkedTopLvId && index == 0 ? '#174A92' : checkedTopLvId == sup.id ? '#174A92' : '' }"
                            @mouseenter="handleSecMenus(sup.childrenMenus), handleCheckedMenuId(sup.id), handleCheckedTopId(sup.id)"
                            v-for="(sup, index) in menus" class=" text-xl text-[#181818] mx-[37px] first-of-type:ml-[14px] 
                                            cursor-pointer hover:text-[#174A92] font-semibold">
                            {{ sup.menu }}
                        </li>
                    </ul>
                </div>
                <div v-show="secMenus && secMenus.length > 0" class="det flex mb-3 pb-10"
                    style="height: calc(100% - 3.75rem);">
                    <div class="sec-title w-[350px] pr-8 border-r border-[#efefef] overflow-y-auto">
                        <ul>
                            <li @click="handleSecLevelRouterData(sec)"
                                @mouseenter="handleTrdMenus(sec.childrenMenus, sec.scenarioList, sec.id)"
                                @mouseleave="removeTimer"
                                :class="[currentCheckedSecMenuId == sec.id ? 'bg-[#efefef] text-[#333] font-semibold' : 'text-[#77777A]']"
                                v-for="sec in secMenus" class="flex justify-between leading-[50px] h-[50px] cursor-pointer 
                                                    hover:font-semibold mb-3 px-3 text-lg hover:bg-[#efefef] hover:text-[#333] 
                                                     overflow-hidden whitespace-nowrap
                                                    text-ellipsis">
                                <div class="label w-11/12">{{ sec.menu }}</div>
                                <div v-show="currentCheckedSecMenuId == sec.id" class="icon self-center">
                                    <img src="https://0.rc.xiniu.com/g4/M00/30/4A/CgAG0mHKzZKAUF7FAAAEK-ZV2TQ848.png"
                                        alt="">
                                </div>
                            </li>


                        </ul>
                    </div>
                    <div v-show="trdMenus && trdMenus.length > 0" class="thr-title w-[350px] pl-8 pr-3">
                        <ul>
                            <li @click="handleTrdLevelRouterData(thr)"
                                @mouseenter="handleProducts(thr.productList, thr.scenarioList, thr.id)"
                                @mouseleave="removeTimer" v-for="thr in trdMenus"
                                class="flex justify-between h-[50px] leading-[50px] cursor-pointer px-2
                                                                                                     hover:bg-[#efefef] text-lg hover:text-[#333] hover:font-semibold text-ellipsis overflow-hidden whitespace-nowrap"
                                :class="[currentCheckedTrdMenuId == thr.id ? 'bg-[#efefef] text-[#333] font-semibold' : 'text-[#77777A]']">
                                <div class="label text-ellipsis overflow-hidden whitespace-nowrap">{{ thr.menu }}</div>
                                <div v-show="currentCheckedTrdMenuId == thr.id" class="icon self-center">
                                    <img src="https://0.rc.xiniu.com/g4/M00/30/4A/CgAG0mHKzZKAUF7FAAAEK-ZV2TQ848.png"
                                        alt="">
                                </div>
                            </li>


                        </ul>
                    </div>
                    <div v-show="products.length > 0 || scenarios.length > 0"
                        class="det-about w-[400px] px-1 h-full overflow-y-auto border-[#d8d8d8]">
                        <ul>
                            <li @click="routerToDetailPage('productDetail', pro.id)" v-if="products && products.length > 0"
                                v-for="pro in products"
                                class="product h-[100px] cursor-pointer border-b border-[#d8d8d8] flex text-sm p-1">
                                <div class="lf pro-pre h-full w-[115px]">
                                    <img class="h-full w-full object-cover" :src="getImage(pro.smallImage)" alt="">
                                </div>
                                <div class="rg info px-3 flex-1 overflow-hidden">
                                    <div
                                        class="pro-name hover:text-[#225195] text-lg text-[#333] w-full h-10 leading-10 text-ellipsis overflow-hidden whitespace-nowrap">
                                        {{ pro.productName }}
                                    </div>
                                    <div class="pro-intro text-[13px] text-[#77777a]">
                                        {{ html_to_text(pro.explain) }}
                                    </div>
                                </div>
                            </li>
                            <li @click="routerToDetailPage('solutionDetail', scenario.id)"
                                v-if="scenarios && scenarios.length > 0" v-for="scenario in scenarios"
                                class="product cursor-pointer h-[100px] flex text-sm p-1">
                                <div class="lf pro-pre overflow-hidden w-[115px]">
                                    <img class="h-full w-full object-cover" :src="getImage(scenario.image)" alt="">
                                </div>
                                <div class="rg info px-3 flex-1 overflow-hidden">
                                    <div
                                        class="pro-name hover:text-[#225195] text-lg text-[#333] w-full h-10 leading-10 text-ellipsis overflow-hidden whitespace-nowrap">
                                        {{ scenario.title }}
                                    </div>
                                    <div class="pro-intro text-[13px] text-[#77777a]">
                                        {{ html_to_text(scenario.detail) }}
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div v-show="trdMenus.length == 0 || (scenarios.length == 0 && products.length == 0)"
                        class="mansion pl-3">
                        <img src="https://0.rc.xiniu.com/g4/M00/38/36/CgAG0mHyBHaAdqbaAABHSG7v9QI051.jpg" alt="">
                    </div>
                </div>
            </div>
        </div>
        <!-- <div class="mask flex-1"></div> -->
    </div>
</template>

<style scoped lang='scss'>
.mask {
    background-color: rgba(200, 200, 200, .5);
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