<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";
import { html_to_text } from "../../utils/htmlToText";

const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();

const route = useRoute();

const banner = ref("https://0.rc.xiniu.com/g4/M00/54/3E/CgAG0mKifZ2AKxnlAAE_1_U6IYg162.jpg");
const m_banner = "https://0.rc.xiniu.com/g4/M00/54/3E/CgAG0mKifaGAFRBuAADYOV8VcEc051.jpg";

const reserveImg = ref("https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg");

const productClass = menuTreeStore.value[1];
const resp = await getSolutionListByPage({
    proIds: productClass.childrenMenus.map(i => i.id),
    pageNo: 1,
    pageSize: 9999,
})

const currentShowing = ref([]);
const checkedType = ref();
const handleProductsCurrentShowing = (id) => {
    if (!id) {
        id = productClass.childrenMenus[0].id;
    }
    checkedType.value = id;
    getData(id);
    currentShowing.value = productClass.childrenMenus.filter(i => (i.id == id))[0];

    crumbStore.SET_CRUMBS_LV_3({
        label: currentShowing.value.menu,
        path: route.path,
        params: route.query,
    });
};
const pageNo = ref(1);
const pageSize = ref(9);
const total = ref(0);
const currentShowingSolutions = ref([]);

const getData = async (id) => {
    const { records } = resp.value.filter(i => i.id == id)[0]?.data?.response;
    currentShowingSolutions.value = records.slice((pageNo.value - 1) * pageSize.value, pageNo.value * pageSize.value);
    total.value = records.length;
};

watch(
    () => route.query,
    (newV) => {
        if (newV.id) handleProductsCurrentShowing(newV.id);
    }
);

const routerToProductListPage = async (id) => {
    await navigateTo({
        name: "solutionDetail",
        query: {
            id,
        },
    });
};

watch(pageNo, (newV) => {
    getData(checkedType.value);
})

onMounted(() => {
    handleProductsCurrentShowing(route.query.id);
})

useHead({
    title: "Industry Solution",
})
</script>

<template>
    <div class="solution-wrap">
        <div class="banner-wrap">
            <img :src="banner" class="w-full hidden md:inline-block" alt="">
            <img :src="m_banner" class="w-full md:hidden inline-block" alt="">
        </div>
        <div class="tabs shadow-xl sticky top-0 bg-white z-20">

            <Crumbs />

            <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto overflow-hidden">
                <ul class="w-full h-full xl:h-auto xl:mt-[10px] xl:mb-[25px] flex flex-wrap items-start">
                    <li v-if="productClass" v-for="i in productClass.childrenMenus"
                        @click="handleProductsCurrentShowing(i.id)"
                        :class="[checkedType == i.id && 'text-[#225195] font-semibold']"
                        class="w-1/3 md:w-auto md:mx-[25px] my-2 text-base text-center md:text-xl xl:text-[24px] hover:text-[#225195] cursor-pointer">
                        {{ i.menu }}</li>
                </ul>
            </div>
        </div>
        <div class="solution-list my-5 xl:my-8">
            <div
                class="list w-full xl:w-[1280px] h-full my-0 px-2 md:p-0 mx-auto grid gap-3 grid-cols-2 md:grid-cols-4 xl:grid-cols-3">
                <div @click="routerToProductListPage(p.id)" v-for="p in currentShowingSolutions"
                    class="solution-item col-span-1 md:col-span-2 xl:col-span-1 overflow-hidden bg-white relative"
                    style="max-height: 335px;">
                    <div class="preview overflow-hidden">
                        <img class="w-full h-full" :src="p.image ? getImage(p.image) : reserveImg" alt="">
                    </div>
                    <div
                        class="solution-name absolute bottom-0 px-2 md:px-6 text-white 
                                            flex items-center justify-center flex-col auto-rows-fr md:font-semibold text-center md:py-5 z-10">

                        <p
                            class="solution-title w-full leading-5 md:leading-normal transition-all duration-500 ease-in-out md:text-2xl text-left translate-y-4">
                            {{ p.title }}</p>

                        <div
                            class="solution-intro transition-all text-left duration-500 ease-in-out text-xs font-normal my-2 translate-y-5">
                            <span class="hidden md:inline">{{ html_to_text(p.detail) }}</span>
                        </div>

                        <div class="to-learn-more w-full transition-all duration-500 ease-in-out
                            hidden md:flex items-start text-xs xl:text-sm font-normal z-10 translate-y-12">
                            <p class="text-white pl-1">MORE</p>
                            <div class="icon w-3 h-3 xl:w-4 xl:h-4 self-center mx-3">
                                <img src="../../assets/img/white_arrow-right_2.png" alt="">
                            </div>
                        </div>
                    </div>
                    <div
                        class="mask w-full h-full absolute top-0 left-0 opacity-0 translate-y-full transition-all duration-300 ease-in-out">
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
.solution-item {
    cursor: pointer;

    &:hover {
        .preview {
            img {
                transform: scale(1.1);
                transition: transform .6s;
            }
        }

        .solution-name {
            // &>p {
            transform: translateY(0);
            // }
        }

        .to-learn-more {
            transform: translateY(0);
        }

        .mask {
            transform: translateY(0);
            opacity: 1;
        }

        img {
            transform: scale(1.1);
        }

        .solution-title,
        .solution-intro {
            transform: translateY(-.3rem);
        }
    }

    .solution-name p {
        display: -webkit-box;
        overflow: hidden;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
    }

    .solution-intro {
        display: -webkit-box;
        overflow: hidden;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
    }
}

.mask {
    background: linear-gradient(to top, rgba(20, 20, 20, .7) 20%, rgba(100, 100, 100, .4) 40%,
            rgba(150, 150, 150, .3) 60%, rgba(240, 240, 240, .2) 80%, rgba(255, 255, 255, 0) 100%, );
}
</style>