<script setup>
import { timestampToTime_YMD } from '../../utils/timeTransform';
import Crumbs from "../../components/BreadCrumbs/index.vue";

const route = useRoute();
const menuTreeStore = useMenuTreeStore();

const banner = "https://0.rc.xiniu.com/g4/M00/39/FB/CgAG0mIKTAiAXB_XAAHDtmtYuPw978.jpg";
const m_banner = "https://0.rc.xiniu.com/g4/M00/54/40/CgAG0mKimn-ATpUoAAs0bC_dLKw738.jpg"

const newsInfo = ref({});

const newsTypeIdList = menuTreeStore.value[2].childrenMenus.find(i => i.menu === "News Center").childrenMenus.map(i => i.id);
const newsList = await getNewsListByPage({
    pageNo: 1,
    pageSize: 9999,
    ids: newsTypeIdList
});
const newsIdList = [];
for (const type of newsList.value) {
    for (const news of type.data.response.records) {
        newsIdList.push(news.id)
    }
}
const resp = await getNewsDetailById({
    ids: newsIdList
});

async function getData(id) {
    newsInfo.value = resp.value.find(i => i.response.id === id).response;
}

const routerToNewsDateilPage = async (id) => {
    await navigateTo({
        name: "newsDetail",
        query: {
            id
        }
    })
}

watch(() => route.query, (newV) => {
    const newsId = newV.id;
    if (newsId) getData(newsId);
})

onMounted(() => {
    const newsId = route.query.id;
    if (newsId) getData(newsId);

})

useHead({
    title: "News Center",
})
</script>

<template>
    <div class="news-detail-page">
        <div class="banner md:h-[170px] relative">
            <img class="hidden md:inline-block w-full h-full" :src="banner" alt="">
            <img class="md:hidden inline-block w-full" :src="m_banner" alt="">
            <div class="page-title absolute w-[1280px] h-full top-0 left-1/2 -translate-x-1/2 hidden md:inline-block">
                <Crumbs style="color:#C6D1C8" />
                <p class="text-[38px] mt-[25px] ml-5 text-white">News Center</p>
            </div>
        </div>
        <div class="news-detail-wrap w-full px-5 xl:px-0 xl:w-[1280px] mx-auto py-[40px] xl:grid grid-cols-12">
            <div class="con col-span-8">
                <div class="news-title text-lg md:text-2xl xl:text-4xl text-[#181818] text-center md:text-left">
                    {{ newsInfo?.title }}
                </div>
                <div
                    class="about flex mt-5 md:mt-[36px] text-xs md:text-sm xl:text-base text-[#666] justify-center md:justify-start">
                    <div class="author flex">
                        <p>Publisher：</p>
                        <p>{{ newsInfo?.author }}</p>
                    </div>
                    <div class="pub-time flex ml-10">
                        <p>Published on：</p>
                        <p>{{ timestampToTime_YMD(newsInfo.createTime) }}</p>
                    </div>
                </div>
                <div class="pubText text-sm md:text-base mt-8 md:mt-[40px] text-[#77777a]" v-html="newsInfo.text">
                </div>

                <div class="about mb-5 md:mb-14 mt-8">
                    <div @click.stop="routerToNewsDateilPage(newsInfo.previous.id)"
                        class="pre my-1 flex text-sm md:text-base text-[#333] md:text-[#77777A] cursor-pointer hover:text-[#225195]"
                        v-if="newsInfo.previous">
                        <p class=" flex-shrink-0">Previous：</p>
                        <p>{{ newsInfo?.previous.title }}</p>
                    </div>
                    <div @click.stop="routerToNewsDateilPage(newsInfo.next.id)"
                        class="next my-1 flex text-sm md:text-base text-[#333] md:text-[#77777A] cursor-pointer hover:text-[#225195]"
                        v-if="newsInfo.next">
                        <p class=" flex-shrink-0">Next：</p>
                        <p>{{ newsInfo?.next.title }}</p>
                    </div>
                </div>
            </div>
            <div class="aside col-start-10 col-span-3">
                <div class="la text-lg mt-3 mb-5 md:text-2xl md:mb-10">
                    <p>Recommend</p>
                </div>
                <ul class="related grid grid-cols-2 gap-2 xl:block">
                    <li @click="routerToNewsDateilPage(i.id)" class="item xl:my-5 col-span-1"
                        v-for="i in newsInfo.relatedNews">
                        <div class="img">
                            <img :src="getImage(i.image)" alt="">
                        </div>
                        <div class="title text-sm my-3 hover:text-[#225195]  cursor-pointer">
                            <p>{{ i.title }}</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
:deep() {
    .page-title {
        li {
            &:hover {
                color: #fff;
            }
        }
    }
}

.news-detail-page {
    .pubText {
        &:deep(*) {
            margin: auto auto;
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
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
        }
    }
}
</style>