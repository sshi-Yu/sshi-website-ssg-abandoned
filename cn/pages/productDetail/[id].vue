<script setup>
import { html_to_text } from "../../utils/htmlToText";
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { setActiveTab } from "../../utils/anchor";

const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();
const route = useRoute();
const { id } = route.params;

const productDetail = (await getProductDetailData({ id }))?.value.response;
const metaKeywords = productDetail.parameterList
  .map((p) => html_to_text(p.parameterContent))
  .join(",");
const metaDesc = html_to_text(productDetail.explain);
const metaTitle = productDetail.productName;

const findLeaf = (tree, targetId, path = []) => {
  if (tree.id === targetId) {
    return [...path, { ...tree }];
  }
  const list =
    tree?.productList && tree?.productList?.length > 0
      ? tree.productList || []
      : tree.childrenMenus || [];
  for (const child of list) {
    const res = findLeaf(child, targetId, [...path, tree]);
    if (res) return res;
  }

  return null;
};
const crumbs = findLeaf(menuTreeStore.value[0], id);

crumbStore.SET_CRUMBS_LV_2(
  {
    label: crumbs[1].menu,
    path: `/productClass/1/8/1/${crumbs[1].id}/${crumbs[1].childrenMenus[0].id}`,
  },
  false
);
crumbStore.SET_CRUMBS_LV_3({
  label: crumbs[2].menu,
  path: `/productClass/1/8/1/${crumbs[1].id}/${crumbs[2].id}`,
});
crumbStore.SET_CRUMBS_LV_4({
  label: crumbs[3].menu,
  path: `/productList/${crumbs[3].id}/1/8`,
});
crumbStore.SET_CRUMBS_LV_5({
  label: productDetail.productName,
  path: route.path,
});

const relatedProductConRef = ref();

const handlerelatedProductScroll = (dir) => {
  const eleStyles = document.defaultView.getComputedStyle(
    relatedProductConRef.value
  );
  const width = +eleStyles["width"].replace("px", "");
  const scrollWidth = relatedProductConRef.value.scrollWidth;
  const relativePosition = Math.abs(
    relatedProductConRef.value.scrollLeft + width - scrollWidth
  );
  if (dir == "rt") {
    if (relativePosition > 30) {
      relatedProductConRef.value.scrollLeft =
        relatedProductConRef.value.scrollLeft + width;
    } else {
      relatedProductConRef.value.scrollLeft = 0;
    }
  } else if (dir == "lt") {
    if (relativePosition < 30) {
      relatedProductConRef.value.scrollLeft =
        relatedProductConRef.value.scrollLeft - width;
    } else {
      relatedProductConRef.value.scrollLeft =
        relatedProductConRef.value.scrollLeft + width;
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
    path: "/productDetail/" + proId,
  });
};

let cancelListener;

onMounted(() => {
  const productId = route.query.id;
  if (productId) getData(productId);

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
  <div class="product-detail-page-wrap">
    <nuxt-link to="/profile">
      <div class="overflow-hidden cursor-pointer banner-wrap">
        <img
          class="hidden w-full sm:inline-block"
          :src="getImage(productDetail?.pcImage)"
          alt=""
        />
        <img
          class="inline-block w-full -ml-20 sm:hidden h-44"
          style="min-width: 640px"
          :src="getImage(productDetail?.mobileImage)"
          alt=""
        />
      </div>
    </nuxt-link>
    <div
      class="sticky top-0 z-10 hidden h-20 bg-white shadow-xl tabs md:block xl:h-28"
    >
      <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
        <Crumbs />

        <ul class="h-full xl:h-[80px] flex justify-center items-center">
          <li
            anchor-point-target="intro"
            @click="scrollToEle('intro')"
            :class="[currentEleId == 'intro' && 'font-semibold text-[#225195]']"
            class="mx-3 xl:mx-16 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            产品介绍
          </li>
          <li
            anchor-point-target="peculiarity"
            @click="scrollToEle('peculiarity')"
            :class="[
              currentEleId == 'peculiarity' && 'font-semibold text-[#225195]',
            ]"
            class="mx-3 xl:mx-16 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            产品特性
          </li>
          <li
            v-if="Object.is(productDetail?.showParamPart, 'Y')"
            anchor-point-target="paramter"
            @click="scrollToEle('paramter')"
            :class="[
              currentEleId == 'paramter' && 'font-semibold text-[#225195]',
            ]"
            class="mx-3 xl:mx-16 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            产品参数
          </li>
          <li
            anchor-point-target="related-product"
            @click="scrollToEle('related-product')"
            :class="[
              currentEleId == 'related-product' &&
                'font-semibold text-[#225195]',
            ]"
            class="mx-3 xl:mx-16 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            相关产品
          </li>
          <li
            anchor-point-target="case"
            @click="scrollToEle('case')"
            :class="[currentEleId == 'case' && 'font-semibold text-[#225195]']"
            class="mx-3 xl:mx-16 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
          >
            应用场景
          </li>
        </ul>
      </div>
    </div>
    <div class="p-1 pt-8 mb-10 product-detail xl:pt-20 xl:mb-20">
      <div id="intro" class="intro">
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">产品介绍</p>
        </div>
        <div class="con text-left xl:w-[1280px] md:mt-[70px] mt-5 my-0 mx-auto">
          <!-- <div class="product-name xl:text-[22px] xl:mt-16 mb-5 font-semibold">
                                            <p>{{ productDetail?.productName }}</p>
                                        </div>
                                        <div class="model text-[#225195]  font-semibold my-6">
                                            <p>{{ productDetail?.productModel }}</p>
                                        </div> -->
          <div class="explain text-sm md:text-base indent-8 text-[#77777A]">
            <p>
              {{ html_to_text(productDetail?.explain) }}
            </p>
          </div>
        </div>
      </div>
      <div
        id="peculiarity"
        class="mt-8 peculiarity xl:mt-20"
        v-show="
          productDetail?.featureList?.length > 0 || !productDetail?.smallImage
        "
      >
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">产品特性</p>
        </div>
        <div class="flex pt-10 con-wrap xl:pt-20">
          <div
            class="con md:w-[1280px] mx-auto flex flex-col md:flex-row items-center"
          >
            <div class="h-full product-img xl:ml-32 md:flex-shrink-0">
              <img
                class="h-full object-contain max-w-[420px]"
                :src="getImage(productDetail?.smallImage)"
                alt=""
              />
            </div>
            <div class="peculiarity-msg w-full xl:w-[1280px] xl:pl-32">
              <p>{{ productDetail?.productName }}</p>
              <p
                v-show="i"
                class="my-3 text-sm md:text-base text-zinc-500"
                v-for="i in productDetail?.featureList"
              >
                {{ html_to_text(i.productFeature) }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="Object.is(productDetail?.showParamPart, 'Y')"
        id="paramter"
        class="mt-10 paramter xl:mt-20"
        v-show="
          productDetail?.parameterList &&
          productDetail?.parameterList.length > 0
        "
      >
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">产品参数</p>
        </div>
        <div class="con xl:w-[1280px] mx-auto mt-[35px]">
          <div
            class="flex items-center text-sm param-item xl:text-base"
            style="min-height: 3.5rem"
            v-for="i in productDetail?.parameterList"
          >
            <div class="param-name font-semibold w-[10em] md:w-[12em]">
              <p class="h-full px-5">{{ html_to_text(i.parameterName) }}</p>
            </div>
            <div class="param-value flex-1 overflow-x-auto text-[#77777A]">
              <p class="h-full px-3">
                {{ html_to_text(i.parameterContent).replace("&nbsp;", "") }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        id="related-product"
        class="mt-10 related-product xl:mt-20"
        v-show="
          productDetail?.productList && productDetail?.productList.length > 0
        "
      >
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">相关产品</p>
        </div>
        <div
          class="con-wrap bg-zinc-100 mt-5 xl:mt-[30px] py-4 xl:py-20 flex items-center justify-center relative"
        >
          <div
            @click="handlerelatedProductScroll('lt')"
            class="absolute flex-shrink-0 cursor-pointer arrow-lt left-5 xl:static hover:scale-110"
          >
            <img src="../../assets/img/arrow-right.png" alt="" />
          </div>
          <div
            ref="relatedProductConRef"
            class="con w-full flex-shrink-0 xl:w-[1280px] mx-6 flex overflow-x-auto overflow-y-hidden"
          >
            <div
              class="flex flex-col flex-shrink-0 mx-2 overflow-x-auto product-item xl:grid md:grid-rows-2 xl:grid-rows-3 xl:gap-0"
              v-for="pro in productDetail?.productList"
            >
              <div
                @click="routerToRelatedProductDetailPage(pro.id)"
                class="row-span-1 bg-white cursor-pointer preview xl:row-span-2"
              >
                <img class="w-full" :src="getImage(pro.smallImage)" alt="" />
              </div>
              <div
                class="pro-info bg-white px-6 py-2 md:pt-[30px] max-h-[150px]"
              >
                <div
                  @click="routerToRelatedProductDetailPage(pro.id)"
                  class="pro-name cursor-pointer hover:text-[#225195] md:text-[22px] text-[#181818] my-2"
                  v-html="pro.productName"
                ></div>
                <div
                  v-show="html_to_text(pro.explain)"
                  class="pro-intro text-sm md:text-base text-[#77777a]"
                >
                  {{ html_to_text(pro.explain).substring(0, 20) }}...
                </div>
              </div>
            </div>
          </div>
          <div
            @click="handlerelatedProductScroll('rt')"
            class="absolute flex-shrink-0 cursor-pointer arrow-lt right-5 xl:static hover:scale-110"
          >
            <img
              class="rotate-180"
              src="../../assets/img/arrow-right.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div
        id="case"
        class="mt-10 case xl:mt-20"
        v-show="
          productDetail?.solutionList && productDetail?.solutionList.length > 0
        "
      >
        <div class="title xl:w-[1280px] pb-10 xl:pb-20">
          <p class="text-xl xl:text-[32px] font-semibold">应用场景</p>
        </div>
        <div
          ref="caseConWrapRef"
          class="flex items-center justify-center con-wrap"
        >
          <div
            ref="caseConRef"
            class="con w-full xl:w-[1280px] mx-1 grid grid-cols-2 xl:grid-cols-3 gap-2"
          >
            <div
              ref="caseRef"
              class="relative col-span-1 overflow-hidden cursor-pointer case-item"
              v-for="ca in productDetail?.solutionList"
            >
              <div class="h-full overflow-hidden preview">
                <img
                  class="w-full h-full transition-transform duration-300"
                  :src="getImage(ca.image)"
                  alt=""
                />
              </div>
              <div
                class="absolute z-10 px-2 text-xl text-white info bottom-2 xl:px-5"
              >
                <div
                  class="transition-transform duration-300 translate-y-6 case-title"
                >
                  <p>{{ ca.title }}</p>
                </div>
                <div
                  class="h-5 text-sm transition-transform duration-300 translate-y-8 case-intro"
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

      <div
        class="mt-10 attachment xl:mt-20"
        v-if="
          productDetail.downloadFiles && productDetail.downloadFiles.length > 0
        "
      >
        <div class="title xl:w-[1280px]">
          <p class="text-xl xl:text-[32px] font-semibold">相关下载</p>
        </div>
        <div class="con-wrap">
          <div
            class="con w-full xl:w-[1280px] mx-auto mt-16 px-5 py-5 bg-[#eee] rounded-md"
          >
            <div
              class="flex items-center justify-between h-24 px-5 my-2 bg-white rounded-md file"
              v-for="i in productDetail.downloadFiles"
            >
              <div class="flex items-center justify-start">
                <div class="inline cover-img">
                  <img
                    class="w-[40px] h-[40px]"
                    src="../../assets/img/file.png"
                    alt=""
                  />
                </div>
                <div
                  class="ml-3 -mt-6 overflow-hidden text-lg font-semibold file-name"
                >
                  <p>{{ i.fileName }}</p>
                </div>
              </div>
              <div class="download-btn">
                <a
                  class="cursor-pointer"
                  :href="download(i.image)"
                  target="_blank"
                  download
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g fill="currentColor">
                      <path
                        fill-rule="evenodd"
                        d="M12 15.25a.75.75 0 0 1 .75.75v4.19l.72-.72a.75.75 0 1 1 1.06 1.06l-2 2a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.06-1.06l.72.72V16a.75.75 0 0 1 .75-.75Z"
                        clip-rule="evenodd"
                      />
                      <path
                        d="M12.226 3.5c-2.75 0-4.964 2.2-4.964 4.897c0 .462.065.909.185 1.331c.497.144.963.36 1.383.64a.75.75 0 1 1-.827 1.25a3.54 3.54 0 0 0-1.967-.589c-1.961 0-3.536 1.57-3.536 3.486C2.5 16.43 4.075 18 6.036 18a.75.75 0 0 1 0 1.5C3.263 19.5 1 17.276 1 14.515c0-2.705 2.17-4.893 4.864-4.983a6.366 6.366 0 0 1-.102-1.135C5.762 4.856 8.664 2 12.226 2c3.158 0 5.796 2.244 6.355 5.221c2.3.977 3.919 3.238 3.919 5.882c0 3.074-2.188 5.631-5.093 6.253a.75.75 0 0 1-.314-1.467c2.24-.48 3.907-2.446 3.907-4.786c0-2.137-1.39-3.962-3.338-4.628a5.018 5.018 0 0 0-1.626-.27c-.583 0-1.14.1-1.658.28a.75.75 0 0 1-.494-1.416a6.517 6.517 0 0 1 3.024-.305A4.962 4.962 0 0 0 12.226 3.5Z"
                      />
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
svg {
  color: #555;
  &:hover {
    color: #225195;
  }
}
.product-detail-page-wrap {
  & *::-webkit-scrollbar {
    display: none;
  }
}

.product-detail {
  .title {
    margin: 0 auto;
  }
}

.peculiarity-msg {
  &:deep(p:first-of-type) {
    color: #225195;
    font-size: 26px;
    font-weight: 600;
    padding-left: 10px;
    margin-bottom: 20px;
    line-height: 1.5em;

    &::before {
      background: none;
    }
  }

  p {
    position: relative;
    letter-spacing: 2px;
    padding-left: 60px;

    &:before {
      content: " ";
      background: url(https://0.rc.xiniu.com/g4/M00/3C/18/CgAG0mIV-WaAalPLAAAEfRs80_U076.jpg)
        no-repeat;
      background-size: 100% 100%;
      position: absolute;
      left: 30px;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 30px;
      height: 2px;
    }
  }
}

.paramter {
  .con {
    & > .param-item {
      &:nth-of-type(2n - 1) {
        background: #eee;
      }
    }

    .param-value {
      line-height: normal;
    }
  }
}

.case {
  .case-item {
    // width: calc(100% - 1rem);

    // @media (min-width: 1280px) {
    //     width: calc(33.33% - 1rem);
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

.related-product {
  .pro-intro {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .product-item {
    width: calc(100% - 1rem);

    @media (min-width: 1280px) {
      width: calc(33.33% - 1rem);
    }

    @media (min-width: 768px) and (max-width: 1279px) {
      width: calc(50% - 1rem);
    }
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
</style>

<style>
.tab-con::-webkit-scrollbar {
  display: none;
}
</style>
