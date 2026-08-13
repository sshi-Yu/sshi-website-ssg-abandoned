<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";
import { html_to_text } from "../../utils/htmlToText";
import PCBanner from "../../assets/img/行业方案.jpg"

const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();

const route = useRoute();
/** 页面路由参数 - [pageNo, pageSize, total, id] */
const { slug } = route.params;

const banner = ref(
  PCBanner
);
const m_banner =
  "	https://0.rc.xiniu.com/g4/M00/45/B7/CgAG0mJP93yAQd1tAADZxtcYpyI263.jpg";

const reserveImg = ref(
  "https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg"
);

const pageNo = ref(+slug[0]);
const pageSize = +slug[1];

const solutionTypeList = menuTreeStore.value[1].childrenMenus;
const solutionTypeId = slug[3];

const selectedSolutionType =
  solutionTypeList.find((i) => i.id === solutionTypeId) || solutionTypeList[0];
const showingSolutionList = selectedSolutionType.scenarioList.slice(
  (pageNo.value - 1) * pageSize,
  pageNo.value * pageSize
);

const total = selectedSolutionType.scenarioList.length;
crumbStore.SET_CRUMBS_LV_2(
  {
    label: menuTreeStore.value[1].menu,
    path: `/solutionClass/1/${pageSize}/${selectedSolutionType.scenarioList.length}/${menuTreeStore.value[1].childrenMenus[0].id}`,
  },
  false
);
crumbStore.SET_CRUMBS_LV_3({
  label: selectedSolutionType.menu,
  path: route.path,
});

const generateToggleTypeRoutePath = (id) => {
  return `/solutionClass/1/${pageSize}/${
    solutionTypeList.find((i) => i.id === id).scenarioList.length
  }/${id}`;
};

const generateToDetailRoutePath = (id) => {
  return `/solutionDetail/${id}`;
};

watch(pageNo, async (newV) => {
  await navigateTo({
    path: generateToggleTypeRoutePath(solutionTypeId),
  });
});

useHead({
  title: "行业方案",
});
</script>

<template>
  <div class="solution-wrap">
    <div class="banner-wrap">
      <img :src="PCBanner" class="hidden w-full md:inline-block" alt="" />
      <img :src="m_banner" class="inline-block w-full md:hidden" alt="" />
    </div>
    <div class="sticky top-0 z-20 bg-white shadow-xl tabs">
      <Crumbs />

      <div
        class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto overflow-hidden"
      >
        <ul
          class="w-full h-full xl:h-auto xl:mt-5 xl:mb-[30px] flex md:justify-around flex-wrap items-center"
        >
          <li
            v-for="i in solutionTypeList"
            :class="[solutionTypeId == i.id && 'text-[#225195] font-semibold']"
            class="w-1/4 md:w-auto md:mx-[30px] my-2 text-base text-center md:text-xl xl:text-[24px] hover:text-[#225195] cursor-pointer"
          >
            <nuxt-link
              :to="generateToggleTypeRoutePath(i.id)"
              class="w-full h-full"
            >
              {{ i.menu }}
            </nuxt-link>
          </li>
        </ul>
      </div>
    </div>
    <div class="my-5 solution-list xl:my-8">
      <div
        class="list w-full xl:w-[1280px] h-full my-0 p-5 md:p-0 mx-auto grid gap-3 grid-cols-3 md:grid-cols-4 xl:grid-cols-3"
      >
        <div
          v-for="p in showingSolutionList"
          class="relative col-span-3 overflow-hidden bg-white solution-item md:col-span-2 xl:col-span-1"
          style="max-height: 335px"
        >
          <nuxt-link :to="generateToDetailRoutePath(p.id)">
            <div class="overflow-hidden preview">
              <img
                class="w-full h-full"
                :src="p.image ? getImage(p.image) : reserveImg"
                alt=""
              />
            </div>
            <div
              class="absolute bottom-0 z-10 flex flex-col items-center justify-center px-6 py-5 font-semibold text-center text-white solution-name auto-rows-fr"
            >
              <p
                class="w-full text-2xl text-left transition-all duration-500 ease-in-out translate-y-4 solution-title"
              >
                {{ p.title }}
              </p>

              <div
                class="my-2 text-xs font-normal text-left transition-all duration-500 ease-in-out translate-y-5 solution-intro"
              >
                <span>{{ html_to_text(p.detail) }}</span>
              </div>

              <div
                class="z-10 flex items-start w-full text-xs font-normal transition-all duration-500 ease-in-out translate-y-12 to-learn-more xl:text-sm"
              >
                <p class="hidden pl-1 text-white md:inline-block">进一步了解</p>
                <div class="self-center w-3 h-3 mx-3 icon xl:w-4 xl:h-4">
                  <img src="../../assets/img/white_arrow-right_2.png" alt="" />
                </div>
              </div>
            </div>
            <div
              class="absolute top-0 left-0 w-full h-full transition-all duration-300 ease-in-out translate-y-full opacity-0 mask"
            ></div>
          </nuxt-link>
        </div>
      </div>

      <Pagination
        :page-no="pageNo"
        :total="total"
        :page-size="pageSize"
        :route-rule="`/solutionClass/pageNo/pageSize/total/${solutionTypeId}`"
      />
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
        transition: transform 0.6s;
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
      transform: translateY(-0.3rem);
    }
  }

  .solution-intro {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
}

.mask {
  background: linear-gradient(
    to top,
    rgba(20, 20, 20, 0.7) 20%,
    rgba(100, 100, 100, 0.4) 40%,
    rgba(150, 150, 150, 0.3) 60%,
    rgba(240, 240, 240, 0.2) 80%,
    rgba(255, 255, 255, 0) 100%
  );
}
</style>
