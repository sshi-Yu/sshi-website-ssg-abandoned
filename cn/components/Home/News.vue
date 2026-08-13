<script setup>
import { timestampToTime_YMD } from "../../utils/timeTransform";
const menuTreeStore = useMenuTreeStore();
const props = defineProps({
  news: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <div class="news-plate-wrap border-t mb-[35px] md:mb-[90px]">
    <div
      class="plate-title w-full px-5 xl:px-0 xl:w-[1280px] mt-[30px] xl:mt-[60px] mb-[30px] xl:mb-[45px] mx-auto flex items-center justify-between overflow-hidden"
    >
      <div class="text-xl font-bold sup-title xl:text-3xl">
        <p>新闻中心</p>
      </div>
      <nuxt-link
        :to="`/newsClass/${
          menuTreeStore[2]?.childrenMenus.find((i) =>
            i.route.includes('newsClass')
          )?.childrenMenus[0].id
        }/1/9`"
      >
        <div
          class="flex items-center overflow-hidden to-learn-more md:ml-5 xl:ml-44"
        >
          <div class="w-5 h-5 mx-2 rotate-180 icon-normal xl:w-6 xl:h-6">
            <img src="../../assets/img/arrow-right@2x.png" alt="" />
          </div>
          <div class="w-5 h-5 mx-2 icon-active xl:w-6 xl:h-6">
            <img src="../../assets/img/arrow-right_1@2x.png" alt="" />
          </div>
          <p class="text-[#225195] w-0">MORE</p>
        </div>
      </nuxt-link>
    </div>
    <div class="news-plate-con w-full px-2 xl:px-0 xl:w-[1280px] my-0 mx-auto">
      <div class="grid grid-cols-2 gap-2 plate-news xl:grid-cols-3 xl:gap-5">
        <nuxt-link :to="`/newsDetail/${n.id}`" v-for="n in news">
          <div class="col-span-1 news-item">
            <div
              class="preview overflow-hidden cursor-pointer h-[133px] md:h-[295px]"
            >
              <img
                class="object-cover h-full transition-transform duration-300 hover:scale-105"
                :src="getImage(n.image)"
                alt=""
              />
            </div>
            <div
              class="flex flex-col justify-between p-2 border about bg-zinc-200 hover:bg-white sm:p-4"
            >
              <div
                class="news-title h-[66px] xl:text-[20px] xl:mb-3 xl:font-bold cursor-pointer hover:text-[#174A92]"
              >
                <p>{{ n.title }}</p>
              </div>
              <div class="text-sm news-time text-zinc-500 md:text-base">
                <p>{{ timestampToTime_YMD(n.createTime) }}</p>
              </div>
            </div>
          </div>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.news-title p {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.to-learn-more {
  cursor: pointer;

  .icon-normal {
    display: inline-block;
  }

  .icon-active {
    display: none;
  }

  p {
    transition: width 0.5s ease-in-out;
  }

  &:hover {
    .icon-active {
      display: inline-block;
    }

    .icon-normal {
      display: none;
    }

    p {
      width: 50px;
    }
  }
}
</style>
