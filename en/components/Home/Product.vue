<script setup>
import { handleIntoView } from '~/utils/intoView'

const props = defineProps({
    intelligent: {
        type: Array,
        default: () => []
    },
    software: {
        type: Array,
        default: () => []
    },
    algorithmCloudService: {
        type: Array,
        default: () => []
    }
})

const productRef = ref();
const handleEleIsIntoView = (entity) => {

    entity.forEach(el => {
        if (el.isIntersecting) {
            // console.log(el.target.children[0]);
            el.target.children[0].style.transform = "translateY(0%)";
            el.target.children[0].style.opacity = "1";
        } else {
            el.target.children[0].style.transform = "translateY(120%)";
            el.target.children[0].style.opacity = "0";
        }
    })
}

const productsCurrentShowing = ref([]);
const checkedType = ref();
const handleProductsCurrentShowing = (type) => {
    checkedType.value = type;
    let tmpArr = [];
    if (type == 0) {
        tmpArr = props.intelligent;
    } else if (type == 1) {
        tmpArr = props.software;
    } else if (type == 2) {
        tmpArr = props.algorithmCloudService;
    }
    else tmpArr = props.intelligent;

    const hasDesc = [];
    const notHasDesc = [];
    tmpArr.forEach(i => i.describe ? hasDesc.push(i) : notHasDesc.push(i));
    productsCurrentShowing.value = [...hasDesc, ...notHasDesc];
}

watch(() => props.intelligent, () => {
    handleProductsCurrentShowing(0);
}, {
    immediate: true
})

const routerToProductPage = async(entity) => {
    if (entity.route && entity.route.indexOf(":") >= 0) { // 传参
        const path = entity.route.substring(entity.route.indexOf("/"), entity.route.lastIndexOf(":"));
        // console.log(path);
        const queryData = entity.id;
        await navigateTo({
            path,
            query: {
                id: queryData
            }
        })
        return;
    }

}

handleProductsCurrentShowing(0)
onMounted(() => {
    handleIntoView(handleEleIsIntoView, productRef.value);
})
</script>

<template>
    <div class="plate-wrap">
        <div class="plate-title px-5 xl:w-[1280px] xl:px-0 my-0 mx-auto xl:flex justify-between items-center mb-[1.8rem]">
            <div class="sup-title text-lg xl:text-[32px] text-[#1A1A1A] font-bold mb-3 xl:mb-0">
                <p>Product Center</p>
            </div>
            <div class="sub-title xl:text-lg">
                <ul class="flex justify-around">
                    <li :class="[checkedType == 0 && 'text-[#235295] font-semibold']"
                        class=" xl:mx-8 cursor-pointer hover:text-[#235295]" @click="handleProductsCurrentShowing(0)">
                        Intelligent Products
                    </li>
                    <li :class="[checkedType == 1 && 'text-[#235295] font-semibold']"
                        class=" xl:mx-8 cursor-pointer hover:text-[#235295]" @click="handleProductsCurrentShowing(1)">
                        Software Products
                    </li>
                    <!-- <li :class="[checkedType == 2 && 'text-[#235295] font-semibold']"
                            class=" xl:mx-8 cursor-pointer hover:text-[#235295]" @click="handleProductsCurrentShowing(2)">算法产品
                        </li> -->
                </ul>
            </div>
        </div>
        <div class="plate-con">
            <div
                class="plate-product md:w-5/6 xl:w-[1280px] my-0 mx-3 md:mx-auto grid grid-cols-2 xl:grid-cols-4 gap-[10px] cursor-pointer">
                <div ref="productRef" class="product-item relative overflow-hidden h-52 xl:h-80"
                    @click="routerToProductPage(pro)" :class="[pro.describe ? 'col-span-2' : 'col-span-1']"
                    v-for="pro in productsCurrentShowing">
                    <div class="product-item-con h-full transition-all duration-1000 ease-in-out delay-200"
                        style="transform: translateY(100%);opacity: 0;">
                        <div class="preview h-full">
                            <img class="w-full h-full transition-transform duration-300" :src="getImage(pro.contentImage)"
                                alt="">
                        </div>
                        <div class="about absolute top-5 left-4 md:left-5">
                            <div class="title mb-3 text-white font-bold text-xl xl:text-[32px]">
                                <p>{{ pro.menu }}</p>
                            </div>
                            <div class="desc text-zinc-400 text-sm xl:text-xl">
                                <p class="flex" v-html="pro.describe.replace(/\n/g, '<br/>')">
                                </p>
                            </div>
                        </div>
                        <div class="to-learn-more opacity-0 absolute bottom-2 left-10 mt-10 transition-all duration-300 ease-in 
                                    hidden md:flex items-center text-md xl:text-md text-white z-10">
                            <p class="hover:underline">MORE</p>
                            <div
                                class="icon w-6 h-6 xl:w-6 xl:h-6 self-center mx-3 transition-transform duration-300 ease-in-out">
                                <img src="@/assets/img/white_arrow-right_2.png" alt="">
                            </div>
                        </div>
                        <div class="mask opacity-0 transition-all duration-300"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
.product-item {


    .mask {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 70%;
        background: linear-gradient(rgba(255, 255, 255, 0), rgba(0, 0, 0, .8));
    }

    &:hover {
        .preview img {
            transform: scale(1.1);
        }

        .to-learn-more {
            opacity: 1;
            bottom: 1.6rem;

            &:hover {
                .icon {
                    transform: translateX(10px);
                }
            }
        }

        .mask {
            opacity: 1;
        }
    }
}

.bottom-tranlate-to-top {
    transform: translateY(0%);
}

.top-tranlate-to-bottom {
    transform: translateY(100%);
}</style>