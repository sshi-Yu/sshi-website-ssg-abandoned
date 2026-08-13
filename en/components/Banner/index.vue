<script setup>
import { ElCarousel, ElCarouselItem } from 'element-plus'
import "element-plus/es/components/carousel/style/css";
import "element-plus/es/components/carousel-item/style/css";

const router = useRouter();

defineProps({
    imgs: {
        type: Array,
        default: () => []
    }
})

defineComponent({
    ElCarousel, ElCarouselItem
})

const currentShowIndex = ref(0);
const change = (index) => {
    setTimeout(() => {
        currentShowIndex.value = index;
    }, 1000)
}

const carouselHeight = ref("620");
const m_BannerRef = ref();
const BannerRef = ref();
const handleCarouselHeight = () => {
    let imgHeight = 0;
    if (document.body.clientWidth < 768) imgHeight = m_BannerRef.value[0]?.height;
    else imgHeight = BannerRef.value[0]?.height;

    if (window.innerWidth > 768) carouselHeight.value = imgHeight + "px";
    else carouselHeight.value = imgHeight + "px";
}

const routerTo = async (route) => {
    let queryData;
    if (route.lastIndexOf("?") > 0) {
        const key = route.substring(+route.lastIndexOf("?") + 1, route.lastIndexOf("="));
        const v = route.substring(+route.lastIndexOf("=") + 1);
        queryData = { [key]: v };
    }
    await navigateTo({
        path: route,
        query: queryData
    })
}

let timer;
const initHeight = () => {
    timer = setInterval(() => {
        handleCarouselHeight();
    }, 300);
};

onMounted(() => {
    window.addEventListener("resize", handleCarouselHeight);

    initHeight();
})

onBeforeUnmount(() => {
    clearInterval(timer)
})

</script>

<template>
    <div id="banner">
        <div class="block text-center">
            <el-carousel :height="carouselHeight" @change="change" :autoplay="imgs.length > 0"
                :arrow="imgs.length > 0 ? 'hover' : 'never'" :interval="5000">
                <el-carousel-item v-for="(item, index) in imgs" :key="item">
                    <div class="banner-img relative xl:text-clip">
                        <img ref="BannerRef" class="w-full h-full my-0 mx-auto hidden md:inline-block"
                            :src="getImage(item.image)" alt="">
                        <img ref="m_BannerRef" class="w-full my-0 mx-auto inline-block md:hidden" style="height: 300px;"
                            :src="getImage(item.image)" alt="">
                        <transition name="hide">
                            <div v-show="currentShowIndex == index"
                                class="title-wrap absolute text-left text-white transition-all duration-300 
                                                left-10 xl:left-1/2 xl:w-[1200px] bottom-1/2 translate-y-1/2 xl:-translate-x-1/2">
                                <div class="title text-lg md:text-4xl xl:text-5xl xl:my-4 xl:h-[60px] font-bold my-2">
                                    {{ item.title }}
                                </div>
                                <div class="subTitle text-[20px] my-4 hidden xl:block" v-html="item.describe">
                                </div>
                                <div @click="routerTo(item.route)" v-if="imgs.length > 0"
                                    class="to-learn-more mt-6 md:mt-16 w-28 md:w-[140px] flex justify-between px-3 
                                                    h-6 md:h-8 leading-5 md:leading-7 border rounded-full text-xs md:text-[15px] cursor-pointer">
                                    <p>MORE</p>
                                    <div class="icon w-5 h-5 md:w-6 md:h-6 self-center transition-transform duration-300">
                                        <img src="@/assets/img/white_arrow-right_2.png" alt="">
                                    </div>
                                </div>
                            </div>
                        </transition>
                    </div>

                </el-carousel-item>
            </el-carousel>
        </div>
    </div>
</template>

<style scoped lang='scss'>
img {
    margin: 0;
    padding: 0;
}

.hide-enter-from,
.hide-leave-to {
    opacity: 0;
}

.hide-enter-to,
.hide-leave-from {
    opacity: 1;
}

.hide-enter-active,
.hide-leave-active {
    transition: all 1s ease-in-out;
}

.to-learn-more {
    p {
        line-height: 2em;
    }

    &:hover {
        p {
            text-decoration: underline;
        }

        .icon {
            transform: translateX(.6rem);
        }
    }
}

// @media (min-width: 1280px) {
//     .banner-img {
//         max-height: 700px;
//     }
// }

// @media (max-width: 1279px) {
//     .banner-img {
//         max-height: 450px;
//     }
// }

:deep() {

    button.el-carousel__arrow.el-carousel__arrow--left,
    button.el-carousel__arrow.el-carousel__arrow--right {
        background-color: #fff;
        color: #222;
        font-size: 22px;
        transition: all .3s ease-in-out;

        &:hover {
            background-color: #235295;
            color: #fff;
        }
    }
}
</style>