<script setup>
import { html_to_text } from '../../utils/htmlToText'
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { setActiveTab } from '../../utils/anchor';


const metaKeywords = ref("")
const metaDesc = ref("")
const metaTitle = ref("");

const route = useRoute();
const menuTreeStore = useMenuTreeStore();
// 获取方案类型id列表
const solutionClassIds = menuTreeStore.value[1].childrenMenus.map(i => i.id);
// 根据类型ids获取方案id列表
const solutionList = await getSolutionListByPage({
    proIds: solutionClassIds,
    pageNo: 1,
    pageSize: 9999,
})
const solutionIds = [];
for (const solutionListItem of solutionList.value) {
    for (const solution of solutionListItem.data.response.records) {
        solutionIds.push(solution.id);
    }
}

const solutionDetail = ref({});
const resp = await getSolutionDetailData(solutionIds);

const getData = async (id) => {
    if (!route.path.includes("solution")) return;
    solutionDetail.value = resp.value.filter(i => i.response.id == id)[0]?.response;
    metaTitle.value = html_to_text(solutionDetail.value.title);
    metaDesc.value = html_to_text(solutionDetail.value.text);
    if (Array.isArray(solutionDetail.value.strongPointList) && solutionDetail.value.strongPointList.length > 0) {
        let str = ""
        solutionDetail.value.strongPointList.forEach(i => {
            str += `${html_to_text(i.strongPoint)},`
        })
        metaKeywords.value = str.slice(0, str.length - 1)
    }
}

const peculiarity = ref([]);
const getFeaturesText = () => {
    const text = html_to_text(solutionDetail.value.features).split("\n");
    const tmpArr = [];
    text.forEach(i => {
        if (i && i != "") {
            if (i.indexOf("[") < 0 && i.indexOf("]") < 0) {
                tmpArr.push(i.trim());
            }
        }
    })
    if (tmpArr[0] == '产品特性') delete tmpArr[0];
    peculiarity.value = [...new Set(tmpArr)];
}

const relatedSolutionConRef = ref();
const handlerelatedSolutionScroll = (dir) => {
    const eleStyles = document.defaultView.getComputedStyle(relatedSolutionConRef.value);
    const width = +eleStyles['width'].replace("px", "");
    const scrollWidth = relatedSolutionConRef.value.scrollWidth;
    const relativePosition = Math.abs(relatedSolutionConRef.value.scrollLeft + width - scrollWidth)
    if (dir == "rt") {
        if (relativePosition > 30) {
            relatedSolutionConRef.value.scrollLeft = relatedSolutionConRef.value.scrollLeft + width;
        } else {
            relatedSolutionConRef.value.scrollLeft = 0;
        }
    }
    else if (dir == "lt") {
        if (relativePosition < 30) {
            relatedSolutionConRef.value.scrollLeft = relatedSolutionConRef.value.scrollLeft - width;
        } else {
            relatedSolutionConRef.value.scrollLeft = relatedSolutionConRef.value.scrollLeft + width;
        }
    }
}

const currentEleId = ref("");
const scrollToEle = (eleId) => {
    currentEleId.value = eleId;
    const ele = document.querySelector("#" + eleId);
    ele.scrollIntoView({
        block: "center"
    });
}


const routerToRelatedProductDetailPage = async (proId) => {
    await navigateTo({
        name: "productDetail",
        query: {
            id: proId
        }
    })
}

const routerToContactUs = async () => {
    sessionStorage.setItem("anchor", "contact");
    await navigateTo({
        path: "/profile"
    })
}

watch(resp, newV => {
    if (newV.value) {
        solutionDetail.value = newV.value.response;
        getFeaturesText()
    }
}, {
    deep: true
})

watch(() => route.query, (newV) => {
    const solutionId = route.query.id;
    if (solutionId) getData(solutionId);
})

let cancelListener;
onMounted(() => {
    getData(route.query.id);
    cancelListener = setActiveTab();
})

onBeforeUnmount(() => {
    cancelListener();
})

useHead({
    title: metaTitle,
    meta: [
        {
            name: "description",
            content: metaDesc
        },
        {
            name: "keywords",
            content: metaKeywords
        },
    ]
})
</script>

<template>
    <div class="solution-detail-page-wrap">
        <div @click="routerToContactUs" class="banner-wrap cursor-pointer">
            <img class="hidden sm:inline-block w-full" :src="getImage(solutionDetail.pcImage)" alt="">
            <img class="sm:hidden inline-block w-full h-44" :src="getImage(solutionDetail.image)" alt="">
        </div>
        <div class="tabs h-20 xl:h-[130px] shadow-xl sticky top-0 bg-white z-10">

            <Crumbs class="my-3" />

            <div class="tab-con h-full xl:h-[80px] xl:w-2/3 my-0 mx-auto">
                <ul class="w-full h-full xl:h-full flex justify-start items-center overflow-x-auto">
                    <li anchor-point-target="intro" @click="scrollToEle('intro')"
                        :class="[currentEleId === 'intro' && 'text-[#225195] font-semibold']"
                        class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
                        Summary</li>
                    <li anchor-point-target="peculiarity" @click="scrollToEle('peculiarity')"
                        :class="[currentEleId === 'peculiarity' && 'text-[#225195] font-semibold']"
                        class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
                        Program features</li>
                    <li anchor-point-target="related-product" @click="scrollToEle('related-product')"
                        :class="[currentEleId === 'related-product' && 'text-[#225195] font-semibold']"
                        class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
                        Related products</li>
                    <li anchor-point-target="case" @click="scrollToEle('case')"
                        :class="[currentEleId === 'case' && 'text-[#225195] font-semibold']"
                        class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
                        Application scenario</li>
                </ul>
            </div>
        </div>
        <div class="solution-detail p-1 pt-10 xl:pt-20 mb-10 xl:mb-20">
            <div id="intro" class="intro">
                <div class="title xl:w-[1280px]">
                    <p class="text-xl xl:text-[32px] font-semibold">Summary</p>
                </div>
                <div class="con text-left xl:w-[1280px] mt-5 xl:mt-[30px] my-0 mx-auto">
                    <!-- <div class="solution-name xl:text-[32px] xl:mt-16 mb-5 font-semibold">
                                        <p>{{ solutionDetail.title }}</p>
                                    </div> -->
                    <!-- <div class="model text-[#225195]  font-semibold my-6">
                                        <p>{{ solutionDetail.productModel }}</p>
                                    </div> -->
                    <div class="explain text-sm md:text-base text-[#77777a] indent-8">
                        <p>
                            {{ html_to_text(solutionDetail.text) }}
                        </p>
                    </div>
                </div>
            </div>
            <div id="peculiarity" class="peculiarity pt-10 xl:pt-20">
                <div class="title xl:w-[1280px]">
                    <p class="text-xl xl:text-[32px] font-semibold">Program features</p>
                </div>
                <div class="con-wrap mt-5 xl:mt-[30px]">
                    <div class="con xl:w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-0">
                        <div class="strong-point md:w-[395px] md:h-[249px] col-span-1 py-2 rounded-md flex flex-col overflow-hidden"
                            v-for="i in solutionDetail.strongPointList" style="background-color: #f9fbfd;">
                            <div class="mx-auto my-5 p-5 w-24 h-24 md:w-28 md:h-28 overflow-hidden">
                                <img :src="getImage(i.fontImage)" alt="">
                            </div>
                            <div>
                                <p class="text-sm md:text-lg my-3 text-center">{{
                                    i.strongPoint
                                }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id="related-product" class="related-product mt-10 xl:mt-20"
                v-show="solutionDetail.productList && solutionDetail.productList.length > 0">
                <div class="title xl:w-[1280px] pb-5 xl:pb-[30px]">
                    <p class="text-xl xl:text-[32px] font-semibold">Related products</p>
                </div>
                <div class="con-wrap bg-zinc-200 py-5 md:py-20 flex items-center justify-center relative">
                    <div @click="handlerelatedSolutionScroll('lt')"
                        class="arrow-lt absolute left-5 md:static hover:scale-110 cursor-pointer mr-5">
                        <img src="../../assets/img/arrow-right.png" alt="">
                    </div>
                    <div ref="relatedSolutionConRef"
                        class="con w-full flex-shrink-0 md:w-[1280px] md:mt-10 mx-2 flex overflow-x-auto overflow-y-hidden">
                        <div class="product-item w-full px-2 md:w-1/2 xl:w-1/3 flex-shrink-0 flex flex-col xl:grid md:grid-rows-2 
                                        xl:grid-rows-3 overflow-x-auto" v-for="pro in solutionDetail.productList">
                            <div @click="routerToRelatedProductDetailPage(pro.id)"
                                class="preview cursor-pointer row-span-1 xl:row-span-2">
                                <img class="w-full" :src="getImage(pro.smallImage)" alt="">
                            </div>
                            <div class="pro-info bg-white p-3 pt-0">
                                <div @click="routerToRelatedProductDetailPage(pro.id)"
                                    class="pro-name cursor-pointer hover:text-[#225195] text-[22px] text-[#181818] my-2"
                                    v-html="pro.productName">
                                </div>
                                <div class="pro-intro mt-5 text-sm text-[#77777A] ">
                                    {{ html_to_text(pro.explain).substring(0, 30) }} ...
                                </div>
                            </div>
                        </div>
                    </div>
                    <div @click="handlerelatedSolutionScroll('rt')"
                        class="arrow-lt absolute right-5 md:static hover:scale-110 cursor-pointer ml-5">
                        <img class=" rotate-180" src="../../assets/img/arrow-right.png" alt="">
                    </div>
                </div>
            </div>

            <div id="case" class="case mt-10 xl:mt-20 ">
                <div class="title xl:w-[1280px]">
                    <p class="text-xl xl:text-[32px] font-semibold">Application scenario</p>
                </div>
                <div ref="caseConWrapRef" class="con-wrap mt-5 xl:mt-[30px] w-full md:w-[1280px] mx-auto">

                    <div ref="caseConRef" class="con grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div ref="caseRef"
                            class="case-item col-span-1 flex-shrink-0 cursor-pointer relative overflow-hidden"
                            v-for="ca in solutionDetail.solutionList">
                            <div class="preview h-full overflow-hidden">
                                <img class="w-full h-full transition-transform duration-300" :src="getImage(ca.image)"
                                    alt="">
                            </div>
                            <div class="info absolute bottom-2 px-5 text-xl text-white z-10">
                                <div class="case-title transition-transform duration-300 translate-y-6">
                                    <p>{{ ca.title }}</p>
                                </div>
                                <div class="case-intro h-5 text-sm transition-transform duration-300 translate-y-6">
                                    <!-- <p>{{ html_to_text(ca.text) }}</p> -->
                                </div>
                            </div>
                            <div
                                class="mask w-full h-full absolute top-0 left-0 opacity-0 translate-y-full transition-all duration-300">
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
.solution-detail-page-wrap {
    & *::-webkit-scrollbar {
        display: none;
    }
}

.solution-detail {
    .title {
        margin: 0 auto;
    }
}

// div:has(.title):not(.solution-detail-page-wrap) {
//     // margin-bottom: 50px;
// }

.peculiarity-msg {
    p {
        letter-spacing: 2px;

        &:before {
            content: " —— ";
            font-size: 20px;
            color: #eee;
            font-weight: 700;
            margin-right: 10px;
        }
    }

}

.paramter {

    .con {

        &>div:has(p) {
            &:nth-of-type(2n - 1) {
                background: #ddd;
            }

        }

    }
}

.case {
    .case-item {
        // width: calc(100% - 1rem);

        // @media (min-width: 1280px) {
        // width: calc(33.33% - 1rem);
        // }

        // @media (min-width: 768px) {
        //     width: calc(50% - 1rem);
        // }

        &:hover {
            .mask {
                transform: translateY(0);
                opacity: 1;
            }

            img {
                transform: scale(1.1);
            }

            .case-title,
            .case-intro {
                transform: translateY(0);
            }
        }
    }
}

.related-solution {
    .pro-intro {
        display: -webkit-box;
        overflow: hidden;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
    }

    .solution-item {
        width: calc(100% - 1rem);

        @media (min-width: 1280px) {
            width: calc(33.33% - 1rem);
        }

        // @media (min-width: 768px) {
        //     width: calc(50% - 1rem);
        // }
    }
}

.mask {
    background: linear-gradient(to top, rgba(20, 20, 20, .6) 20%, rgba(100, 100, 100, .4) 40%,
            rgba(150, 150, 150, .3) 60%, rgba(240, 240, 240, .2) 80%, rgba(255, 255, 255, 0) 100%, );
}

.pro-intro {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
}
</style>