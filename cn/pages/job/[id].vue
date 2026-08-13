<script setup>
import { timestampToTime_YMD } from '../../utils/timeTransform'

const route = useRoute();

const headBanner = "https://0.rc.xiniu.com/g4/M00/37/D1/CgAG0mHuaGeACc1UAACTnIaEjuQ962.jpg";
const jobInfo = (await getJobDetail(route.params.id) || {})?.value?.response || {}
const recommendJobs = (await getRecommendJob(route.params.id) || {})?.value?.response || []

useHead({
    title: "职位招聘",
})
</script>

<template>
    <div class="job-detail-page-wrap">
        <div class="header w-full relative inline-block">
            <div class="banner w-full h-full absolute top-0 -z-10">
                <img :src="headBanner" class="w-full h-full" alt="">
            </div>
            <div class="header-con-wrap w-full max-w-[1280px] md:h-[240px] mx-auto">
                <div class="con w-full px-5 xl:px-0 mx-auto py-5">
                    <div class="top flex justify-between">
                        <div class="back text-zinc-300 text-sm cursor-pointer hover:text-white">
                            <nuxt-link to="/join">
                                <p>返回职位列表</p>
                            </nuxt-link>
                        </div>
                        <div class="pub-time text-zinc-200 text-sm md:text-base">
                            <p>发布时间:{{ timestampToTime_YMD(jobInfo.createTime) }}</p>
                        </div>
                    </div>
                    <div class="mid flex flex-col  xl:flex-row xl:justify-between xl:items-center xl:mt-5 xl:mb-2">
                        <div class="lt flex mt-5 mb-2">
                            <div class="job-name text-sm md:text-[32px] text-white">
                                <p>{{ jobInfo.name }}</p>
                            </div>
                            <!-- <div class="pay ml-6 text-sm md:text-2xl text-red-400">
                                <p>{{ jobInfo?.salary || '面议' }}</p>
                            </div> -->
                        </div>
                        <div class="rt">
                            <ul class="flex flex-wrap text-sm xl:text-base mt-3 xl:mt-0 mb-3 xl:mb-0">
                                <li
                                    class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    六险一金
                                </li>
                                <li
                                    class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    带薪年假
                                </li>
                                <li
                                    class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    病假</li>
                                <li
                                    class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    婚假</li>
                                <li
                                    class="m-2 ml-0 flex-shrink-0 px-2 border border-[#47FF99] rounded-full text-[#47FF99]">
                                    产假</li>
                            </ul>
                        </div>
                    </div>
                    <div class="bot">
                        <div class="condition flex">
                            <ul class="flex">
                                <li class="mx-1 text-zinc-400 text-sm">{{ jobInfo.addressName }}</li>
                                <li class="mx-1 text-zinc-400 text-sm">{{ jobInfo.expName }}</li>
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
                    <p class="my-3">专业要求</p>
                    <p class="pl-5 text-sm">{{ jobInfo.specialty }}</p>
                </div>
                <div class="desc py-5 border-b">
                    <div class="title">
                        <p class="py-5">职位描述</p>
                    </div>
                    <div class="station pl-5">
                        <div class="title my-2 text-sm">岗位职责：</div>
                        <div class="ml-4" v-html="jobInfo.responsibility?.replaceAll('\n', '<br>')"></div>
                    </div>
                    <div class="condition pl-5 mb-10">
                        <div class="title my-2 text-sm">任职要求：</div>
                        <div class="ml-4" v-html="jobInfo.officeSkill?.replaceAll('\n', '<br>')"></div>
                    </div>
                </div>
                <div class="pay pl-5 py-5 border-b">
                    <p>薪资： {{ jobInfo?.salary || '面议' }}</p>
                </div>
                <div class="mail pt-5 pb-10 border-b">
                    <div class="title mb-5">投递方式</div>
                    <p class="pl-5 my-2 text-sm">简历投递邮箱：hrsz@maxvision.com.cn（深圳）；hrwh@maxvision.com.cn（武汉）；</p>
                    <p class="pl-5 my-2 text-sm">邮件&简历命名格式：应聘职位+学校+年级+姓名</p>
                </div>
                <div class="contact pt-5 pb-10 border-b">
                    <div class="title mb-5">联系方式</div>
                    <p class="pl-5 my-1 text-sm">深圳电话：0755-83849888</p>
                    <p class="pl-5 my-1 text-sm">武汉电话：027-87288298</p>
                    <p class="pl-5 my-1 text-sm">手机端：关注微信公众号“盛视科技”</p>

                    <p class="pl-5 my-1 text-sm mt-8">深圳市南山区高新北四道11号盛视大厦</p>
                    <p class="pl-5 my-1 text-sm">武汉研发中心：武汉市东湖新技术开发区神墩三路60号盛视创新科技广场 </p>
                    <p class="pl-5 my-1 text-sm">产品中心：东莞市茶山镇鞍月路2号</p>
                    <p class="pl-5 my-1 text-sm">北京分公司：北京市朝阳区昆泰国际大厦19楼</p>
                </div>
            </div>
            <div class="aside-con w-50 py-10 px-5 xl:px-0">
                <div class="title text-base py-3 border-b">推荐职位</div>
                <ul>
                    <nuxt-link :to="`/job/${i?.id}`" v-for="i in recommendJobs">
                        <li @click="routerTo(i)" class="py-4 border-b flex">
                            <p class="hover:text-[#225195]  cursor-pointer text-sm xl:text-base">{{ i.name }}</p>
                            <p class="text-xs xl:text-base text-red-500 border border-red-500 ml-3 px-1">NEW</p>
                        </li>
                    </nuxt-link>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'></style>