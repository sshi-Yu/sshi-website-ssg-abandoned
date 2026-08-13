<script setup>
import { timestampToTime_YMD } from '../../utils/timeTransform';
import { ElPagination } from 'element-plus';
import "element-plus/es/components/pagination/style/css";
import Crumbs from "../../components/BreadCrumbs/index.vue";

defineComponent({
    ElPagination
})

const menuTreeStore = useMenuTreeStore();
const route = useRoute();

const banner = ref("https://0.rc.xiniu.com/g4/M00/54/40/CgAG0mKimnSAISfMABnsYqrWBy8821.jpg");
const m_banner = "https://0.rc.xiniu.com/g4/M00/54/40/CgAG0mKimn-ATpUoAAs0bC_dLKw738.jpg";

const reserveImg = ref("https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg");

const newsList = ref([]);
const pageNo = ref(1);
const pageSize = ref(9);
const total = ref(0);
const isAppend = ref(false);

const newClass = menuTreeStore.value[2].childrenMenus.find(i => i.menu === "News Center");
const newClassIds = newClass.childrenMenus.map(i => i.id);
const resp = await getNewsListByPage({
    pageNo: 1,
    pageSize: 9999,
    ids: newClassIds
});

const resetPageInfo = () => {
    pageNo.value = 1;
    pageSize.value = 9;
    total.value = 0;
}

const currentShowing = ref([]);
const checkedType = ref();
const handleNewsCurrentShowing = (id) => {
    if (!id) {
        id = newClass.childrenMenus[0].id;
    }
    checkedType.value = id;
    currentShowing.value = newClass.childrenMenus.filter(i => (i.id == id))[0];

    resetPageInfo();
    getData(id, true);
}

watch(() => route.query, (newV) => {
    if (newV.id) handleNewsCurrentShowing(newV.id);
    getData(newV.id);
}, {
    deep: true
})

watch(pageNo, (newV) => {
    getData(checkedType.value);
})

const routerToNewsDateilPage = async (id) => {
    await navigateTo({
        name: "newsDetail",
        query: {
            id
        }
    })
}

async function getData(id, toggle = false) { // append 判断是追加还是重置，用于区别移动端和PC端
    const records = resp.value.find(i => i.type === currentShowing.value.id).data.response.records;
    newsList.value = records.slice((pageNo.value - 1) * pageSize.value, pageNo.value * pageSize.value);
    total.value = records.length;
}

const loadMore = () => {
    pageNo.value += 1;
}


onMounted(() => {
    handleNewsCurrentShowing(route.query.id);

    const width = window.innerWidth;
    if (width > 768) {
        isAppend.value = false;
    } else {
        isAppend.value = true;
    }

    window.addEventListener("resize", function () {
        var width = window.innerWidth;
        if (width > 768) {
            isAppend.value = false;
        } else {
            isAppend.value = true;
        }
    });
})

definePageMeta({
    title: 'News Center',
    name: "newsClass",
    path: "/newsClass"
})

useHead({
    title: "News Center",
})
</script>

<template>
    <div class="new-wrap text-center">
        <div class="banner-wrap">
            <img :src="banner" class="hidden md:inline-block" alt="">
            <img :src="m_banner" class="md:hidden inline-block" alt="">
        </div>
        <div class="tabs h-20 xl:h-28 shadow-xl sticky top-0 bg-white z-20">

            <Crumbs />

            <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
                <ul class="w-full h-full xl:h-auto xl:mt-[30px] flex justify-center items-center">
                    <li v-for="i in newClass?.childrenMenus" @click="handleNewsCurrentShowing(i.id)"
                        :class="[checkedType == i.id ? 'text-[#225195] font-semibold' : 'text-[#181818]']"
                        class="mx-8 md:mx-20 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
                        {{ i.menu }}</li>
                </ul>
            </div>
        </div>
        <div class="new-con w-full px-2 xl:w-[1280px] mx-auto my-10 text-left">
            <ul class="news-list grid grid-cols-2 xl:grid-cols-3 gap-3">
                <li class="news-item flex flex-col justify-between" v-for="n in newsList">
                    <div class="img h-full">
                        <img :src="getImage(n.image)" class="h-full object-cover" alt="">
                    </div>
                    <div class="msg p-2 xl:px-[30px] xl:py-[20px] bg-[#f4f7fa] cursor-pointer border hover:bg-white"
                        @click="routerToNewsDateilPage(n.id)">
                        <div
                            class="news-title md:font-semibold text-[16px] text-[#333] xl:text-[22px] hover:text-[#225195]">
                            <p>{{ n.title }}</p>
                        </div>
                        <div class="time text-sm text-[#666] pt-3 xl:pt-[25px]">
                            <p>{{ timestampToTime_YMD(n.createTime) }}</p>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
        <div @click.stop="loadMore" v-if="pageNo * pageSize < total"
            class="loadMore inline-block md:hidden mx-auto rounded-full text-white px-10 py-1 mb-10 bg-[#225195]">
            <p>More</p>
        </div>
        <div class="pagination-wrap hidden md:flex w-full overflow-hidden justify-center mt-5 mb-8 xl:mt-10 xl:mb-24">
            <el-pagination background layout="prev, pager, next" v-model:current-page="pageNo" :page-size="pageSize"
                :total="total" />
        </div>
    </div>
</template>

<style scoped lang="scss">
.news-title {
    &>p {
        display: -webkit-box;
        overflow: hidden;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
    }

}
</style>
