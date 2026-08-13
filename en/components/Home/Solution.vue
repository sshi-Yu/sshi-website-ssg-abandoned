<script setup>

const defaultPrev = "https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg";

const props = defineProps({
    solutions: {
        type: Array,
        default: () => []
    }
})

let tmp1 = "small";
let tmp2 = "large";
props.solutions.map((i, index, arr) => {
    if (tmp1 === "large" && tmp2 === "small") {
        i['size'] = tmp1 = "small";
    } else if (tmp1 === "small" && tmp2 === "large") {
        i['size'] = tmp1 = "large";
    } else if (tmp1 === "large" && tmp2 === "large") {
        i['size'] = tmp2 = "small";
    } else if (tmp1 === "small" && tmp2 === "small") {
        i['size'] = tmp2 = "large";
    }
    if (index == arr.length - 2 || index == arr.length - 1) i['size'] = "mini";
})


const routerToSolutionPage = async (id = props.solutions[0].id) => {
    await navigateTo({
        name: "solutionClass",
        query: {
            id
        }
    })
}

</script>

<template>
    <div class="plate-wrap">
        <div class="plate-title w-full px-5 xl:w-[1280px] xl:px-0 mt-[30px] mb-[30px] xl:mt-[74px] xl:mb-[35px] mx-auto flex items-center
                justify-between overflow-hidden">
            <div class="sup-title text-lg xl:text-[32px] text-[#1a1a1a] font-bold">
                <p>Solution</p>
            </div>
            <!-- <div @click="routerToSolutionPage(undefined)"
                class="to-learn-more flex items-center md:ml-5 xl:ml-44 mt-3 md:mt-0 overflow-hidden">
                <div class="icon-normal w-5 h-5 xl:w-6 xl:h-6 mx-2 rotate-180">
                    <img src="..//assets/img/arrow-right@2x.png" alt="">
                </div>
                <div class="icon-active w-5 h-5 xl:w-6 xl:h-6 mx-2">
                    <img src="..//assets/img/arrow-right_1@2x.png" alt="">
                </div>
                <p class="text-[#225195] w-0">MORE</p>
            </div> -->
            <div @click="routerToSolutionPage(undefined)"
                class="to-learn-more flex items-center md:ml-5 xl:ml-44 overflow-hidden">
                <div class="icon-normal w-5 h-5 xl:w-6 xl:h-6 mx-2 rotate-180">
                    <img src="@/assets/img/arrow-right@2x.png" alt="">
                </div>
                <div class="icon-active w-5 h-5 xl:w-6 xl:h-6 mx-2">
                    <img src="@/assets/img/arrow-right_1@2x.png" alt="">
                </div>
                <p class="more text-[#225195] w-0">MORE</p>
            </div>
        </div>
        <div class="plate-con">
            <div class="plate-solution cursor-pointer  flex flex-wrap">

                <div @click="routerToSolutionPage(s.id)" class="solution-item relative overflow-hidden" :class="[
                    s.size == 'large' && 'w-full xl:w-[58%] h-[210px] xl:h-[482px] large',
                    s.size == 'small' && 'w-full xl:w-[42%] h-[210px] xl:h-[482px] small']"
                    v-for="(s, index) in solutions.filter(i => i.size !== 'mini')">

                    <div class="preview h-full" v-show="s.size !== 'mini'">
                        <img class="h-full w-full transition-transform duration-700"
                            :src="s.coverImage ? getImage(s.coverImage) : defaultPrev" alt="">
                    </div>

                    <div class="about px-5 absolute right-0 z-10 top-5 w-full xl:top-full xl:-translate-y-[180px] 
                                text-xl md:text-3xl transition-all duration-700" :class="[
                                    index % 2 == 0 ? 'about-lg' : 'xl:pl-24']">
                        <div class="title mb-3 text-black font-bold"
                            :class="[s.size == 'large' && s.size !== 'mini' && 'xl:text-[50px]',]">

                            <p class="overflow-hidden xl:leading-[70px] text-ellipsis whitespace-nowrap w-2/3">{{
                                s.menu }}</p>
                        </div>
                        <div v-show="s.size !== 'mini'" class="desc text-zinc-700 text-sm xl:text-base">
                            <p class="flex" v-html="s.describe.replace(/\n/g, '<br/>')">
                            </p>
                        </div>
                    </div>

                    <div class="to-learn-more to-learn-more-normal" :class="[
                        s.size !== 'mini' && index % 2 == 0 ? 'learn-more-lg px-8' : ' pl-8 md:pl-[100px] md:pr-8'
                    ]">

                        <p class="">MORE</p>

                        <div class="icon w-6 h-6 xl:w-6 xl:h-6 self-center mx-3 transition-all duration-700">
                            <img src="@/assets/img/white_arrow-right_2.png" alt="">
                        </div>

                    </div>
                    <div v-show="s.size !== 'mini'" class="mask transition-all duration-700"></div>
                    <div v-show="s.size !== 'mini'" class="mask-hover transition-all duration-700 opacity-0"></div>
                </div>

                <div
                    class="w-[95%] xl:w-[1280px] mx-auto mt-[20px] pb-[20px] xl:mt-[35px] xl:pb-[35px] flex items-center md:justify-between">
                    <div @click="routerToSolutionPage(s.id)"
                        class="solution-item mini w-1/2 md:w-auto flex flex-col md:flex-row md:items-center"
                        v-for="s in solutions.filter(i => i.size == 'mini')">
                        <div class="title">
                            <p
                                class="overflow-hidden text-lg xl:leading-[70px] xl:text-[30px] text-[#1A1A1A] font-semibold text-ellipsis whitespace-nowrap">
                                {{
                                    s.menu }}</p>
                        </div>
                        <div class="to-learn-more hidden md:flex items-center md:ml-5 xl:ml-44 mt-3 md:mt-0">

                            <p class="text-[#225195]">MORE</p>

                            <div class="icon w-5 h-5 xl:w-6 xl:h-6 mx-2 transition-all duration-700">
                                <img src="@/assets/img/arrow-right_1.png" alt="">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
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

        .more {
            width: 50px;
        }
    }
}

.solution-item {


    .mask,
    .mask-hover {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: linear-gradient(to right, #fff, transparent), url(../../assets/img/white-mask.png);
        background-size: cover;
    }

    @media (min-width: 1280px) {
        .mask {
            background-image: linear-gradient(to right, rgba(255, 255, 255, .8) calc((100vw - 1280px) / 10), transparent), url(../../assets/img/white-mask.png);
        }

        .about-lg {
            padding-left: calc((100vw - 1280px) / 2);
        }

        .learn-more-lg {
            left: calc((100vw - 1340px) / 2);
        }

        .about-normal {}
    }

    .mask-hover {
        background: url(../../assets/img/black-mask.png) no-repeat;
        background-size: cover;
    }

    .to-learn-more {

        &:hover {

            p {
                text-decoration: underline;
            }

            .icon {
                transform: translateX(10px);
            }
        }

    }

    .to-learn-more-normal {
        @apply mt-10 transition-all duration-700 text-base md:text-lg xl:text-xl text-white z-10;
        width: 100%;
        opacity: 0;
        position: absolute;
        bottom: 0;
        display: flex;
        align-items: center;
    }

    .to-learn-more-mini {
        opacity: 0;
        width: 635px;
        opacity: 100;
        color: #225195;
        display: flex;
        justify-content: flex-end;
    }


    &:hover {
        .preview img {
            transform: scale(1.1);
        }

        .white-mask {
            opacity: 0;
        }

        .to-learn-more:not(.mini) {
            opacity: 1;
        }

        .about:not(.mini) {
            @media (min-width: 768px) {
                transform: translateY(-250px);
            }

            p {
                color: white;
            }
        }

        .to-learn-more-normal {
            bottom: 1.2rem;
        }

        .mask-hover {
            opacity: 1;
        }

        .mask {
            display: none;
        }

    }
}
</style>
<style>
.plate-wrap {
    margin-top: 40px;
}
</style>