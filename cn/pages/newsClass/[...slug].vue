<script setup>
import { timestampToTime_YMD } from "../../utils/timeTransform";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";
import Crumbs from "../../components/BreadCrumbs/index.vue";

defineComponent({
  ElPagination,
});

const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();
const route = useRoute();
/** 页面路由参数 - [menuId, pageNo, pageSize] */
const { slug } = route.params;

const banner = ref(
  "https://0.rc.xiniu.com/g4/M00/3E/B6/CgAG0mImwo-AEtE5AASGPsbPL5M345.jpg"
);
const m_banner =
  "https://0.rc.xiniu.com/g4/M00/43/BD/CgAG0mJDx_2AAvrhAANgRVFjffw060.jpg";

const pageNo = ref(+slug[1] || 1);
const pageSize = +slug[2] || 9;
const isAppend = ref(false);

const newsTypeList = menuTreeStore.value[2].childrenMenus.find(
  (i) => i.menu === "新闻中心"
);
const selectedNewsType = slug[0];
const { records: newsList, total } = (
  await getNewsListByPage({
    pageNo: pageNo.value,
    pageSize,
    id: selectedNewsType,
  })
)?.value?.response;

crumbStore.SET_CRUMBS_LV_2(
  {
    label: "新闻中心",
    path: `/newsClass/${newsTypeList.childrenMenus[0].id}/1/9`,
  },
  false
);
crumbStore.SET_CRUMBS_LV_3({
  label: newsTypeList.childrenMenus.find((i) => i.id == selectedNewsType).menu,
  path: route.path,
});

watch(pageNo, async (newV) => {
  await navigateTo({
    path: `/newsClass/${selectedNewsType}/${newV}/${pageSize}`,
  });
});

// const loadMore = () => {
//   pageNo.value += 1;
// };

const generateNewsTypeRoutePath = (entity) => {
  return `/newsClass/${entity.id}/1/${pageSize}`;
};

const generateNewsDetailRoutePath = (entity) => {
  return `/newsDetail/${entity.id}`;
};

onMounted(() => {
  window.addEventListener("resize", function () {
    var width = window.innerWidth;
    if (width > 768) {
      isAppend.value = false;
    } else {
      isAppend.value = true;
    }
  });
});

useHead({
  title: "新闻中心",
});
</script>

<template>
  <div class="text-center new-wrap">
    <div class="banner-wrap">
      <img :src="banner" class="hidden md:inline-block" alt="" />
      <img :src="m_banner" class="inline-block md:hidden" alt="" />
    </div>
    <div class="sticky top-0 z-20 h-20 bg-white shadow-xl tabs xl:h-28">
      <Crumbs />

      <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
        <ul
          class="w-full h-full xl:h-auto xl:mt-[30px] flex justify-center items-center"
        >
          <nuxt-link
            :to="generateNewsTypeRoutePath(i)"
            v-for="i in newsTypeList.childrenMenus"
          >
            <li
              :class="[
                selectedNewsType == i.id && 'text-[#225195] font-semibold',
              ]"
              class="mx-8 md:mx-20 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer"
            >
              {{ i.menu }}
            </li>
          </nuxt-link>
        </ul>
      </div>
    </div>
    <div class="new-con w-full px-2 xl:w-[1280px] mx-auto my-10 text-left">
      <ul class="grid grid-cols-2 gap-3 news-list xl:grid-cols-3">
        <nuxt-link :to="generateNewsDetailRoutePath(n)" v-for="n in newsList">
          <li class="flex flex-col justify-between news-item">
            <div class="h-full img">
              <img :src="getImage(n.image)" class="w-full h-full" alt="" />
            </div>
            <div
              class="msg p-2 xl:px-[30px] xl:py-[20px] bg-[#f4f7fa] cursor-pointer border hover:bg-white"
            >
              <div
                class="news-title md:font-semibold text-[16px] text-[#333] xl:text-[22px] hover:text-[#225195]"
              >
                <p>{{ n.title }}</p>
              </div>
              <div class="time text-sm text-[#666] xl:pt-[25px]">
                <p>{{ timestampToTime_YMD(n.createTime) }}</p>
              </div>
            </div>
          </li>
        </nuxt-link>
      </ul>
    </div>
    <!-- <div
      @click.stop="loadMore"
      v-if="pageNo * pageSize < total"
      class="loadMore inline-block md:hidden mx-auto rounded-full text-white px-10 py-1 mb-10 bg-[#225195]"
    >
      <p>加载更多</p>
    </div> -->

    <Pagination
      :page-no="pageNo"
      :total="total"
      :page-size="pageSize"
      :route-rule="`/newsClass/${selectedNewsType}/pageNo/pageSize`"
    />
  </div>
</template>

<style scoped lang="scss">
.news-title {
  & > p {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}
</style>
