<script setup>
import { timestampToTime_YMD } from '../../utils/timeTransform'

const route = useRoute();

const { jobs, screeningCondition } = useJoin();
const headBanner = "https://0.rc.xiniu.com/g4/M00/37/D1/CgAG0mHuaGeACc1UAACTnIaEjuQ962.jpg";
const jobInfo = ref({});

const routerBack = async () => {
    await navigateTo({
        name: "join"
    })
}

const routerTo = async (jobInfo) => {
    await navigateTo({
        name: "job",
        query: {
            jobInfo: encodeURIComponent(JSON.stringify({
                ...jobInfo,
                exp: screeningCondition.exp.filter(e => e.id == jobInfo.exp)[0].label,
                category: screeningCondition.category.filter(e => e.id == jobInfo.category)[0].label,
                address: screeningCondition.address.filter(e => e.id == jobInfo.address)[0].label
            }))
        }
    })
}

const showDefaultJobInfo = () => {
    routerTo(jobs[0]);
}

watch(() => route.query, (newV) => {
    try {
        const info = JSON.parse(decodeURIComponent(newV.jobInfo));
        jobInfo.value = info;
    } catch (error) {
        showDefaultJobInfo();
    }
})

onMounted(() => {
    try {
        const info = JSON.parse(decodeURIComponent(route.query.jobInfo));
        jobInfo.value = info;
    } catch (error) {
        showDefaultJobInfo();
    }
})

useHead({
    title: "Join Us",
})
</script>

<template>
    <div class="job-detail-page-wrap">
        <div class="header w-full relative inline-block">
            <div class="banner w-full h-full absolute top-0 -z-10">
                <img :src="headBanner" class="w-full h-full" alt="">
            </div>
            <div class="header-con-wrap w-full max-w-[1280px] md:h-[260px] mx-auto">
                <div class="con w-full px-5 xl:px-0 mx-auto py-5">
                    <div class="top flex justify-between">
                        <div @click="routerBack" class="back text-zinc-300 text-sm cursor-pointer hover:text-white">
                            <p>Back to job list</p>
                        </div>
                        <div class="pub-time text-zinc-200 text-sm md:text-base">
                            <p>Released on:{{ timestampToTime_YMD(jobInfo.createTime) }}</p>
                        </div>
                    </div>
                    <div class="mid flex flex-col  xl:flex-row xl:justify-between xl:items-center xl:mt-5 xl:mb-2">
                        <div class="lt flex mt-5 mb-2">
                            <div class="job-name text-sm md:text-[32px] text-white">
                                <p>{{ jobInfo.name }}</p>
                            </div>
                            <div class="pay ml-6 text-sm md:text-2xl text-red-400">
                                <!-- <p>面议</p> -->
                            </div>
                        </div>
                        <div class="rt max-w-[500px]">
                            <ul class="flex flex-wrap text-sm xl:text-base mt-3 xl:mt-0 mb-3 xl:mb-0">
                                <li class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    Six insurances and one housing fund
                                </li>
                                <li class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    Paid annual leave
                                </li>
                                <li class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    Sick leave</li>
                                <li class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    Marriage leave</li>
                                <li class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    Maternity leave</li>
                            </ul>
                        </div>
                    </div>
                    <div class="bot">
                        <div class="condition flex">
                            <ul class="flex">
                                <li class="mx-1 text-zinc-400 text-sm">{{ jobInfo.address }}</li>
                                <li class="mx-1 text-zinc-400 text-sm">{{ jobInfo.exp }}</li>
                                <li class="mx-1 text-zinc-400 text-sm">{{ jobInfo.education }}</li>
                            </ul>
                            <div class="new-tip ml-3">
                                <p class="border-2 border-red-600 text-red-600 text-xs">NEW</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
        <div class="con w-full md:w-[1280px] mx-auto flex flex-col xl:flex-row justify-between">
            <div class="main-con py-10 px-3 md:px-8 flex-1 text-[#181818]">
                <div class="specialty pb-5 border-b">
                    <p class="my-3">Major Requirements</p>
                    <p class="pl-5 text-sm">{{ jobInfo.specialty }}</p>
                </div>
                <div class="desc py-5 border-b">
                    <div class="title">
                        <p class="py-5">Job Description </p>
                    </div>
                    <div class="station pl-5 text-sm">
                        <div class="title my-2">Job responsibilities:</div>
                        <ul>
                            <li v-for="(i, index) in jobInfo.desc?.station" class="station-item text-sm my-2">
                                {{ `${index + 1}、 ${i}` }}
                            </li>
                        </ul>
                    </div>
                    <div class="condition pl-5 mb-10">
                        <div class="title my-2">Position requirements:</div>
                        <ul>
                            <li v-for="(i, index) in jobInfo.desc?.condition" class="condition-item text-sm my-2">
                                {{ `${index + 1}、 ${i}` }}
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="pay pl-5 py-5 border-b">
                    <p>Negotiable</p>
                </div>
                <div class="mail pt-5 pb-10 border-b text-sm">
                    <div class="title mb-5">Send your resume to </div>
                    <p class="pl-5 my-2">Email for resume : hrsz@maxvision.com.cn (Shenzhen); and hrwh@maxvision.com.cn
                        (Wuhan).</p>
                    <p class="pl-5 my-2">Email & resume naming: Job applied + your name</p>
                </div>
                <div class="contact pt-5 pb-10 border-b">
                    <div class="title mb-5">Contact</div>
                    <p class="pl-5 my-2 text-sm">Shenzhen: 0755-83849888</p>
                    <p class="pl-5 my-2 text-sm">Wuhan: 027-87288298</p>
                    <p class="pl-5 my-2 text-sm">For mobile users: Follow Maxvision’s WeChat official account</p>

                    <p class="pl-5 my-2 text-sm mt-8">HQ Add: 42F, 43F and 45F, Block A, Xinhao e Du, Caitian Road No.7018,
                        Futian District, Shenzhen，Guangdong, China</p>
                    <p class="pl-5 my-2 text-sm">Wuhan R&D Center: Huagong Technology Industry Building, No. 876, Luoyu
                        Road, Hongshan District, Wuhan, China </p>
                    <p class="pl-5 my-2 text-sm">Product Center:No. 4 Factory House, No. 2 Anyue Road, Chashan Town,
                        Dongguan City</p>
                </div>
            </div>
            <div class="aside-con w-50 py-10 px-5 xl:px-0">
                <div class="title text-lg py-3 border-b text-[#181818]">Recommend Position</div>
                <ul>
                    <li @click="routerTo(i)" class="py-4 border-b flex" v-for="i in jobs">
                        <p class="hover:text-[#225195] text-[#666] cursor-pointer text-sm">{{ i.name }}</p>
                        <p class="text-xs text-red-500 border border-red-500 ml-3 px-1">NEW</p>
                    </li>
                </ul>
        </div>
    </div>
</div></template>

<style scoped lang='scss'></style>