<script setup>
import { html_to_text } from "../../utils/htmlToText";
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { setActiveTab } from "../../utils/anchor";

const crumbStore = useBreadcrumbsStore();
const metaTitle = ref("");
const metaKeywords = ref("");
const metaDesc = ref("");

const route = useRoute();
const menuTreeStore = useMenuTreeStore();

const solutionDetail = (await getSolutionDetailData({ id: route.params.id }))
  .value?.response;

const findLeaf = (tree, targetId, path = []) => {
  if (tree.id === targetId) {
    return [...path, { ...tree }];
  }
  const list =
    tree?.scenarioList && tree?.scenarioList?.length > 0
      ? tree.scenarioList || []
      : tree.childrenMenus || [];
  for (const child of list) {
    const res = findLeaf(child, targetId, [...path, tree]);
    if (res) return res;
  }

  return null;
};
const crumbs = findLeaf(menuTreeStore.value[1], route.params.id);
crumbStore.SET_CRUMBS_LV_2({
  label: crumbs[0].menu,
  path: `/solutionClass/1/9/1/${crumbs[0].childrenMenus[0].id}`,
});
crumbStore.SET_CRUMBS_LV_3({
  label: crumbs[1].menu,
  path: `/solutionClass/1/9/1/${crumbs[1].id}`,
});
crumbStore.SET_CRUMBS_LV_4({
  label: solutionDetail.title,
  path: route.path,
});

const relatedSolutionConRef = ref();
const handlerelatedSolutionScroll = (dir) => {
  const eleStyles = document.defaultView.getComputedStyle(
    relatedSolutionConRef.value
  );
  const width = +eleStyles["width"].replace("px", "");
  const scrollWidth = relatedSolutionConRef.value.scrollWidth;
  const relativePosition = Math.abs(
    relatedSolutionConRef.value.scrollLeft + width - scrollWidth
  );
  if (dir == "rt") {
    if (relativePosition > 30) {
      relatedSolutionConRef.value.scrollLeft =
        relatedSolutionConRef.value.scrollLeft + width;
    } else {
      relatedSolutionConRef.value.scrollLeft = 0;
    }
  } else if (dir == "lt") {
    if (relativePosition < 30) {
      relatedSolutionConRef.value.scrollLeft =
        relatedSolutionConRef.value.scrollLeft - width;
    } else {
      relatedSolutionConRef.value.scrollLeft =
        relatedSolutionConRef.value.scrollLeft + width;
    }
  }
};

const currentEleId = ref("");
const scrollToEle = (eleId) => {
  currentEleId.value = eleId;
  const ele = document.querySelector("#" + eleId);
  ele.scrollIntoView({
    block: "center",
  });
};

const routerToRelatedProductDetailPage = async (proId) => {
  await navigateTo({
    path: `/productDetail/${proId}`,
  });
};

const routerToContactUs = async () => {
  // sessionStorage.setItem("anchor", "contact");
  await navigateTo({
    path: "/profile",
  });
};

let cancelListener;
onMounted(() => {
  cancelListener = setActiveTab();
});

onBeforeUnmount(() => {
  cancelListener();
});

useHead({
  title: metaTitle,
  meta: [
    {
      name: "description",
      content: metaDesc,
    },
    {
      name: "keywords",
      content: metaKeywords,
    },
  ],
});
</script>

<template>
  <div class="solution-detail-page-wrap">
    <div class="cursor-pointer banner-wrap" @click="routerToContactUs">
      <img
        class="hidden w-full sm:inline-block"
        :src="getImage(solutionDetail?.pcImage)"
        alt=""
      />
      <img
        class="inline-block w-full sm:hidden h-44"
        :src="getImage(solutionDetail?.image)"
        alt=""
      />
    </div>
    <div class="tabs h-20 xl:h-[130px] shadow-xl sticky top-0 bg-white z-10">
      <Crumbs class="my-3" />

      <div class="tab-con h-full xl:h-[80px] xl:w-1/2 my-0 mx-auto">
        <ul
          class="flex items-center justify-start w-full h-full overflow-x-auto xl:h-full"
        >
          <li
            anchor-point-target="intro"
            @click="scrollToEle('intro')"
            :class="[
              currentEleId === 'intro' && 'text-[#225195] font-semibold',
            ]"
            class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            方案概述
          </li>
          <li
            anchor-point-target="peculiarity"
            @click="scrollToEle('peculiarity')"
            :class="[
              currentEleId === 'peculiarity' && 'text-[#225195] font-semibold',
            ]"
            class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            方案特点
          </li>
          <li
            anchor-point-target="related-product"
            @click="scrollToEle('related-product')"
            :class="[
              currentEleId === 'related-product' &&
                'text-[#225195] font-semibold',
            ]"
            class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            相关产品
          </li>
          <li
            anchor-point-target="case"
            @click="scrollToEle('case')"
            :class="[currentEleId === 'case' && 'text-[#225195] font-semibold']"
            class="w-full mx-1 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            应用场景
          </li>
        </ul>
      </div>
    </div>
    <div class="p-1 pt-10 mb-10 solution-detail xl:pt-20 xl:mb-20">
      <div id="intro" class="intro">
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">方案概述</p>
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
              {{ html_to_text(solutionDetail?.text) }}
            </p>
          </div>
        </div>
      </div>
      <div id="peculiarity" class="pt-10 peculiarity xl:pt-20">
        <div class="title xl:w-[1280px] md:pb-5">
          <p class="text-xl xl:text-[32px] font-semibold">方案特点</p>
        </div>
        <div class="con-wrap mt-5 xl:mt-[30px]">
          <div
            class="con xl:w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-0"
          >
            <div
              class="strong-point md:w-[395px] md:h-[249px] col-span-1 py-2 rounded-md flex flex-col overflow-hidden"
              v-for="i in solutionDetail?.strongPointList"
              style="background-color: #f9fbfd"
            >
              <div
                class="w-24 h-24 p-5 mx-auto my-5 overflow-hidden md:w-28 md:h-28"
              >
                <img :src="getImage(i.fontImage)" alt="" />
              </div>
              <div>
                <p class="my-3 text-sm text-center md:text-lg">
                  {{ i.strongPoint }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="related-product"
        class="mt-10 related-product xl:mt-20"
        v-show="
          solutionDetail?.productList && solutionDetail?.productList.length > 0
        "
      >
        <div class="title xl:w-[1280px] pb-5 xl:pb-[30px]">
          <p class="text-xl xl:text-[32px] font-semibold">相关产品</p>
        </div>
        <div
          class="relative flex items-center justify-center py-5 con-wrap bg-zinc-200 md:py-20"
        >
          <div
            @click="handlerelatedSolutionScroll('lt')"
            class="absolute mr-5 cursor-pointer arrow-lt left-5 md:static hover:scale-110"
          >
            <img src="../../assets/img/arrow-right.png" alt="" />
          </div>
          <div
            ref="relatedSolutionConRef"
            class="con w-full flex-shrink-0 md:w-[1280px] md:mt-10 mx-2 flex overflow-x-auto overflow-y-hidden"
          >
            <div
              class="flex flex-col flex-shrink-0 w-full px-2 overflow-x-auto product-item md:w-1/2 xl:w-1/3 xl:grid md:grid-rows-2 xl:grid-rows-3"
              v-for="pro in solutionDetail?.productList"
            >
              <div
                @click="routerToRelatedProductDetailPage(pro.id)"
                class="row-span-1 cursor-pointer preview xl:row-span-2"
              >
                <img class="w-full" :src="getImage(pro.smallImage)" alt="" />
              </div>
              <div class="p-3 pt-0 bg-white pro-info">
                <div
                  @click="routerToRelatedProductDetailPage(pro.id)"
                  class="pro-name cursor-pointer hover:text-[#225195] text-[22px] text-[#181818] my-2"
                  v-html="pro.productName"
                ></div>
                <div class="pro-intro mt-5 text-sm text-[#77777A]">
                  {{ html_to_text(pro.explain).substring(0, 80) }} ...
                </div>
              </div>
            </div>
          </div>
          <div
            @click="handlerelatedSolutionScroll('rt')"
            class="absolute ml-5 cursor-pointer arrow-lt right-5 md:static hover:scale-110"
          >
            <img
              class="rotate-180"
              src="../../assets/img/arrow-right.png"
              alt=""
            />
          </div>
        </div>
      </div>

      <div id="case" class="mt-10 case xl:mt-20">
        <div class="title xl:w-[1280px] md:pb-5">
          <p class="text-xl xl:text-[32px] font-semibold">应用场景</p>
        </div>
        <div
          ref="caseConWrapRef"
          class="con-wrap mt-5 xl:mt-[30px] w-full md:w-[1280px] mx-auto"
        >
          <div
            ref="caseConRef"
            class="grid grid-cols-2 gap-3 con md:grid-cols-3"
          >
            <div
              ref="caseRef"
              class="relative flex-shrink-0 col-span-1 overflow-hidden cursor-pointer case-item"
              v-for="ca in solutionDetail?.solutionList"
            >
              <div class="h-full overflow-hidden preview">
                <img
                  class="w-full h-full transition-transform duration-300"
                  :src="getImage(ca.image)"
                  alt=""
                />
              </div>
              <div class="absolute z-10 px-5 text-xl text-white info bottom-2">
                <div
                  class="transition-transform duration-300 translate-y-6 case-title"
                >
                  <p>{{ ca.title }}</p>
                </div>
                <div
                  class="h-5 text-sm transition-transform duration-300 translate-y-6 case-intro"
                >
                  <!-- <p>{{ html_to_text(ca.text) }}</p> -->
                </div>
              </div>
              <div
                class="absolute top-0 left-0 w-full h-full transition-all duration-300 translate-y-full opacity-0 mask"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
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
//     margin-bottom: 50px;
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
    & > div:has(p) {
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
  background: linear-gradient(
    to top,
    rgba(20, 20, 20, 0.6) 20%,
    rgba(100, 100, 100, 0.4) 40%,
    rgba(150, 150, 150, 0.3) 60%,
    rgba(240, 240, 240, 0.2) 80%,
    rgba(255, 255, 255, 0) 100%
  );
}

.pro-intro {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
</style>
