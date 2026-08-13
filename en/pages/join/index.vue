<script setup>
const { infoCard, boon }  = useJoin();

const banner1 = "https://0.rc.xiniu.com/g4/M00/37/B9/CgAG0mHuHe6AWRYbAAWlZk6MxNw300.jpg";
const m_banner1 = "https://0.rc.xiniu.com/g4/M00/37/B9/CgAG0mHuHe-AbZLkAAJhXSmNXnc218.jpg";
const banner2 = "https://0.rc.xiniu.com/g4/M00/37/C7/CgAG0mHuUquAY08UAAVdtpkNeNE819.jpg";
const m_banner2 = "https://0.rc.xiniu.com/g4/M00/37/C7/CgAG0mHuUquAY08UAAVdtpkNeNE819.jpg";
const banner3 = "https://0.rc.xiniu.com/g4/M00/37/C3/CgAG0mHuR0uAIE0qAAT_1FPGpfQ356.jpg";

useHead({
    title: "Join Us",
})
</script>

<template>
    <div class="join-page-wrap">
        <div class="join-page">
            <div class="banner-wrap relative">
                <img :src="banner1" class="w-full hidden md:inline-block" alt="">
                <img :src="m_banner1" class="md:hidden inline-block" alt="">
                <p
                    class="absolute w-full text-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-xl md:text-[32px] xl:text-5xl">
                    Heroes are not Judged by Qualification, but by Virtue</p>
            </div>

            <div class="company-info w-full px-5 xl:px-0 xl:w-2/3 mx-auto md:mt-16 md:mb-28">
                <div
                    class="title text-center my-7 md:my-10 text-lg text-[#225195] md:text=[#333333] md:text-5xl font-semibold">
                    <p>Company Information</p>
                </div>
                <div class="con">
                    <div class="card-wrap flex flex-col xl:flex-row">
                        <div class="card border mx-3 mb-5 xl:my-0 flex flex-col justify-between" v-for="card in infoCard">
                            <div class="info xl:py-10 px-6" style="background: #fbfdff;">
                                <div class="title md:text-xl xl:text-[32px] font-semibold text-[#225195] my-5">
                                    <p>{{ card.title }}</p>
                                </div>
                                <div class="desc text-sm xl:text-base text-[#333333]">
                                    <p>{{ card.desc }}</p>
                                </div>
                            </div>
                            <div class="img">
                                <img :src="card.url" class="w-full hidden md:inline-block" alt="">
                                <img :src="card.m_url" class="w-full md:hidden inline-block" alt="">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="banner-wrap relative">
                <img :src="banner2" class="object-cover w-full h-[340px] md:h-[466px]" alt="">
                <p class="absolute w-full text-center top-1/3 xl:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white 
                            px-3 text-xl xl:text-6xl">
                    We are Looking Forward to the Joining of Outstanding Talents With Ideals and Aspirations</p>
            </div>

            <div class="con py-7 md:py-0 md:my-24 px-5">
                <div
                    class="title text-center text-lg text-[#225195] md:text-[#333] md:text-2xl xl:text-5xl font-semibold mb-2 md:my-7">
                    <p>Give Capable Employees a Stage to Fully Display Themselves</p>
                </div>
                <div class="subhead text-center md:text-xl xl:text-[32px] text-[#225195] ">
                    <p>Here, your talents and efforts will also be seen!</p>
                </div>
            </div>

            <div class="boon-wrap text-center bg-zinc-100 overflow-hidden">
                <div class="boon w-full px-2 xl:px-0 xl:w-2/3 mx-auto xl:mt-20 mb-10">
                    <div class="title text-lg md:text-5xl text-[#225195] md:text-[#333] font-semibold my-5 md:my-10">
                        <p>Our Welfare</p>
                    </div>
                    <div class="con">
                        <div class="bonn-list xl:flex">
                            <div class="small grid grid-cols-2 xl:grid-cols-5 grid-rows-2 gap-2">
                                <div class="boon-item text-white md:text-xl mx-1" v-for="i in boon.small">
                                    <div class="img relative">
                                        <img :src="i.url" class="w-full" alt="">
                                        <p class="w-full absolute top-1/2 -translate-y-1/2 px-3">{{ i.title }}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="large my-3 xl:my-0">
                                <div class="boon-item text-white md:text-xl" v-for="i in boon.large">
                                    <div class="img relative h-52 overflow-hidden xl:h-auto">
                                        <img :src="i.url" class="w-full" alt="">
                                        <p class="w-full absolute top-1/2 -translate-y-1/2">{{ i.title }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="title my-5 xl:mt-20 xl:mb-10 text-lg font-semibold md:font-normal md:text-2xl xl:text-5xl text-[#225195]  text-center">
                <p>Our job application</p>
            </div>
            <div class="banner-wrap relative">
                <img :src="banner3" class="w-full h-60 md:h-96" alt="">
                <p
                    class="absolute w-full text-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-[32px] xl:text-6xl">
                    Social recruitment & Campus Recruitment</p>
            </div>

            <div class="recruit bg-zinc-100">
                <div class="recruit-con w-full xl:w-2/3 mx-auto md:my-20">
                    <JobScreening />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
.company-info {
    .con {
        .card-wrap {
            .card {
                .info {
                    .desc {
                        p {
                            line-height: 2em;
                        }
                    }
                }
            }
        }
    }
}
</style>