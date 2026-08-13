<script setup>
import { timestampToTime_YMD } from '~/utils/timeTransform'

const props = defineProps({
    news: {
        type: Array,
        default: () => []
    }
})

const routerToNewsDateilPage = async (id) => {
    await navigateTo({
        name: "newsDetail",
        query: {
            id
        }
    })
}
const routerToNewsClassPage = async () => {
    await navigateTo({
        name: "newsClass"
    })
}
</script>

<template>
    <div class="news-plate-wrap border-t mb-[35px] md:mb-[90px]">
        <div
            class="plate-title w-full px-5 xl:px-0 xl:w-[1280px] mt-[30px] xl:mt-[60px] mb-[30px] xl:mb-[45px] mx-auto flex items-center justify-between overflow-hidden">
            <div class="sup-title text-lg xl:text-[32px] text-[#1a1a1a] font-bold">
                <p>News</p>
            </div>
            <div @click="routerToNewsClassPage"
                class="to-learn-more flex items-center md:ml-5 xl:ml-44 mt-3 overflow-hidden">
                <div class="icon-normal w-5 h-5 xl:w-6 xl:h-6 mx-2 rotate-180">
                    <img src="@/assets/img/arrow-right@2x.png" alt="">
                </div>
                <div class="icon-active w-5 h-5 xl:w-6 xl:h-6 mx-2">
                    <img src="@/assets/img/arrow-right_1@2x.png" alt="">
                </div>
                <p class="text-[#225195] w-0">MORE</p>
            </div>
        </div>
        <div class="news-plate-con w-full px-2 xl:px-0 xl:w-[1280px] my-0 mx-auto">
            <div class="plate-news grid grid-cols-2 xl:grid-cols-3 gap-2 xl:gap-5">
                <div @click="routerToNewsDateilPage(n.id)" class="news-item col-span-1" v-for="n in news">
                    <div class="preview overflow-hidden cursor-pointer h-[133px] md:h-[295px]">
                        <img class="h-full object-cover hover:scale-105 transition-transform duration-300"
                            :src="getImage(n.image)" alt="">
                    </div>
                    <div class="about bg-zinc-200 hover:bg-white border p-2 sm:p-4 flex flex-col justify-between">
                        <div
                            class="news-title h-[66px] xl:text-[20px] xl:mb-3 xl:font-bold cursor-pointer hover:text-[#174A92]">
                            <p>{{ n.title }}</p>
                        </div>
                        <div class="news-time text-zinc-500 text-sm md:text-base">
                            <p>{{ timestampToTime_YMD(n.createTime) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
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
        transition: width .5s ease-in-out;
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