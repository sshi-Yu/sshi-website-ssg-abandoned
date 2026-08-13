<script setup>
import { timestampToTime_YMD } from "../../utils/timeTransform";
import Crumbs from "../../components/BreadCrumbs/index.vue";

const route = useRoute();
const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();

const banner =
  "https://0.rc.xiniu.com/g4/M00/39/FB/CgAG0mIKTAiAXB_XAAHDtmtYuPw978.jpg";
const m_banner =
  "https://0.rc.xiniu.com/g4/M00/43/98/CgAG0mJCyqCADAmJAAsVz73uGAY298.png";

const newsInfo = (await getNewsDetailById({ id: route.params.id })).value
  ?.response;

const menus = menuTreeStore.value[2].childrenMenus.find((i) =>
  i.route.includes("news")
);
const findLeaf = (tree, targetId, path = []) => {
  if (tree.id === targetId) {
    return [...path, { ...tree }];
  }
  const list = tree.childrenMenus || [];
  for (const child of list) {
    const res = findLeaf(child, targetId, [...path, tree]);
    if (res) return res;
  }

  return null;
};
const crumbs = findLeaf(menus, newsInfo.menuId);
crumbStore.SET_CRUMBS_LV_2({
  label: crumbs[0].menu,
  path: `/newsClass/${crumbs[0].childrenMenus[0].id}/1/9`,
});
crumbStore.SET_CRUMBS_LV_3({
  label: crumbs[1].menu,
  path: `/newsClass/${crumbs[1].id}/1/9`,
});

const generateRoutePath = (entity) => {
  return `/newsDetail/${entity.id}`;
};

useHead({
  title: "新闻中心",
  meta: [
    {
      name: "keywords",
      content: newsInfo?.title,
    },
  ],
});
</script>

<template>
  <div class="news-detail-page">
    <div class="banner md:h-[170px] relative">
      <img class="hidden w-full h-full md:inline-block" :src="banner" alt="" />
      <img class="inline-block w-full md:hidden" :src="m_banner" alt="" />
      <div
        class="page-title absolute w-[1280px] h-full top-0 left-1/2 -translate-x-1/2 hidden md:inline-block"
      >
        <Crumbs style="color: #c6d1c8" />
        <p class="text-[38px] mt-[10px] ml-5 text-white">新闻中心</p>
      </div>
    </div>
    <div
      class="news-detail-wrap w-full px-5 xl:px-0 xl:w-[1280px] mx-auto py-[40px] xl:grid grid-cols-12"
    >
      <div class="col-span-8 con">
        <div
          class="news-title text-lg text-[#181818] md:text-2xl xl:text-4xl text-center md:text-left"
        >
          {{ newsInfo?.title }}
        </div>
        <div
          class="about flex mt-5 md:mt-[36px] text-xs md:text-sm xl:text-base text-[#666] justify-center md:justify-start"
        >
          <!-- <div class="flex author">
                        <p>发布者：</p>
                        <p>{{ newsInfo?.author }}</p>
                    </div> -->
          <div class="flex ml-10 pub-time">
            <p>发布时间：</p>
            <p>{{ timestampToTime_YMD(newsInfo.createTime) }}</p>
          </div>
        </div>
        <div
          class="pubText mt-8 md:mt-[40px] text-[#77777a]"
          v-html="newsInfo.text"
        ></div>
        <div class="mt-8 mb-5 about md:mb-14">
          <nuxt-link
            :to="generateRoutePath(newsInfo.previous)"
            v-if="newsInfo.previous"
          >
            <div
              class="pre my-1 flex text-sm md:text-base text-[#333] md:text-[#77777A] cursor-pointer hover:text-[#225195]"
            >
              <p class="flex-shrink-0">上一篇：</p>
              <p>{{ newsInfo?.previous.title }}</p>
            </div>
          </nuxt-link>
          <nuxt-link
            :to="generateRoutePath(newsInfo.next)"
            v-if="newsInfo.next"
          >
            <div
              class="next my-1 flex text-sm md:text-base text-[#333] md:text-[#77777A] cursor-pointer hover:text-[#225195]"
            >
              <p class="flex-shrink-0">下一篇：</p>
              <p>{{ newsInfo?.next.title }}</p>
            </div>
          </nuxt-link>
        </div>
      </div>
      <div class="col-span-3 col-start-10 aside">
        <div class="mt-3 mb-5 text-lg la md:text-2xl md:mb-10">
          <p>相关推荐</p>
        </div>
        <ul class="grid grid-cols-2 gap-2 px-5 related xl:block xl:px-0">
          <nuxt-link
            :to="generateRoutePath(i)"
            v-for="i in newsInfo.relatedNews"
          >
            <li class="col-span-1 item xl:my-5">
              <div class="img">
                <img :src="getImage(i.image)" alt="" />
              </div>
              <div
                class="title text-sm my-3 hover:text-[#225195] cursor-pointer"
              >
                <p>{{ i.title }}</p>
              </div>
            </li>
          </nuxt-link>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
:deep() {
  .page-title {
    li {
      &:hover {
        color: #fff;
      }
    }
  }
}

br {
  height: 5px !important;
}

.news-detail-page {
  .pubText {
    &:deep(*) {
      margin: auto auto;
      p {
        line-height: initial;
      }
    }
  }

  .related {
    .title {
      display: -webkit-box;
      overflow: hidden;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
  }

  .about {
    .pre,
    .next {
      p {
        line-height: 1.5em;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
    }
  }
}
</style>
