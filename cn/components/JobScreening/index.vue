<script setup>
import { getJobDict } from '~/composables/job';
import { timestampToTime_YMD } from '../../utils/timeTransform'

// 筛选条件
const conditions = (await getJobDict() || {})?.value?.response || {};
// 列表
const jobList = (await getJobList() || {})?.value?.response || [];

const searchCondition = reactive({
    addressId: conditions?.workLocationList?.[0]?.code,
    categoryId: conditions?.jobCategoryList?.[0]?.code,
    expId: conditions?.workExperienceList?.[0]?.code,
    pubTimeId: conditions?.releasedList?.[0]?.code
})
const jobName = ref("");
const currentShowingJobs = ref([]);

const handleSearchCondition = (key, id) => {
    searchCondition[key] = id;
}

const filterCurrentShowingJobs = () => {
    // 复制 jobList 到临时数组
    let tmpArr = [...jobList];

    // 根据工作地点筛选
    if (searchCondition.addressId != 0) {
        tmpArr = tmpArr.filter(job => job.address == searchCondition.addressId);
    }

    // 根据职位类别筛选
    if (searchCondition.categoryId != 0) {
        tmpArr = tmpArr.filter(job => job.category == searchCondition.categoryId);
    }

    // 根据工作经验筛选
    if (searchCondition.expId != 0) {
        tmpArr = tmpArr.filter(job => job.exp == searchCondition.expId);
    }

    // 根据发布时间筛选
    // if (searchCondition.pubTimeId != 0) {
    //     tmpArr = tmpArr.filter(job => job.pubTime == searchCondition.pubTimeId);
    // }

    currentShowingJobs.value = tmpArr;
}

const filterCurrentShowingJobsByJobName = () => {
    if (!jobName.value || jobName.value.length == 0) {
        currentShowingJobs.value = jobList;
        return;
    }
    const tmpArr = [];
    currentShowingJobs.value.forEach(i => {
        if (!(i.name.indexOf(jobName.value) < 0)) {
            tmpArr.push(i);
        }
    })
    currentShowingJobs.value = tmpArr;
}

watch(jobName, (newV, oldV) => {
    if (newV != oldV) filterCurrentShowingJobsByJobName();
})

watch(() => searchCondition, (newV) => {
    filterCurrentShowingJobs();
}, {
    immediate: true,
    deep: true
})

</script>

<template>
    <div class="job-screening py-5 md:mx-5">
        <div class="bg-white px-2 md:px-14 pt-10 rounded-md">
            <div class="search-input-box flex items-center w-full md:h-14 border rounded-full overflow-hidden px-5">
                <input v-model="jobName" class="flex-1" placeholder="请输入搜索内容" type="text" name="search" id="">
                <div @click="filterCurrentShowingJobsByJobName"
                    class="search-btn w-24 md:w-36 text-sm h-8 md:h-10 rounded-full bg-[#225195] text-white text-center leading-8 md:leading-10 cursor-pointer ml-5">
                    <p class="leading-8 md:leading-10">搜索</p>
                </div>

            </div>

            <div class="search-conditions p-3 overflow-hidden">
                <ul class="conditons">
                    <li class="flex my-5">
                        <div class="category-name text-sm md::text-base flex-shrink-0 mr-3">
                            <p>工作地点</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('addressId', i.code)"
                                :class="[searchCondition.addressId == i.code && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] "
                                v-for="i in conditions?.workLocationList">
                                {{
                                    i?.name
                                }}
                            </p>
                        </div>
                    </li>
                    <li class="flex my-5">
                        <div class="category-name text-sm md::text-base flex-shrink-0 mr-3">
                            <p>职位类别</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('categoryId', i.code)"
                                :class="[searchCondition.categoryId == i.code && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] "
                                v-for="i in conditions?.jobCategoryList">
                                {{
                                    i?.name
                                }}</p>
                        </div>
                    </li>
                    <li class="flex my-5">
                        <div class="category-name text-sm md::text-base flex-shrink-0 mr-3">
                            <p>工作经验</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('expId', i.code)"
                                :class="[searchCondition.expId == i.code && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] "
                                v-for="i in conditions?.workExperienceList">
                                {{
                                    i?.name
                                }}</p>
                        </div>
                    </li>
                    <!-- <li class="flex my-5">
                        <div class="category-name text-sm md::text-base flex-shrink-0 mr-3">
                            <p>发布时间</p>
                        </div>
                        <div class="pubTime flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('pubTimeId', i.code)"
                                :class="[searchCondition.pubTimeId == i.code && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] " v-for="i in conditions?.releasedList">
                                {{
                                    i?.name
                                }}</p>
                        </div>
                    </li> -->
                </ul>
            </div>
        </div>

        <div class="jobs-list">
            <div v-show="currentShowingJobs.length == 0" class="null-tip p-5 bg-white mt-5">
                <p class="text-center">暂无数据</p>
            </div>
            <nuxt-link :to="`/job/${i?.id}`" v-for="i in currentShowingJobs">
                <div class="job mx-2 my-5 py-3 md:py-5 px-3 md:px-14 rounded-md overflow-hidden bg-white">
                    <div class="job-name flex justify-between">
                        <p class="text-lg md:text-xl font-normal md:font-semibold text-[#225195] cursor-pointer">
                            {{ i.name }}
                        </p>
                        <div class="text-sm md:text-base text-[#666]" style="line-height: 2.2em;">
                            <p class="hidden md:inline-block">发布时间：</p>
                            {{ timestampToTime_YMD(i.createTime) }}
                        </div>
                    </div>
                    <div class="conditions">
                        <ul class="flex my-3 text-sm md:text-base text-[#666]">
                            <li class="mr-3">{{ i?.createBy }}</li>
                            <li class="mr-3">{{ i?.expName }}</li>
                            <li class="mr-3">{{ i?.categoryName }}</li>
                            <li class="mr-3">{{ i?.education }}</li>
                        </ul>
                        <li class="mr-3 text-sm md:text-base">
                            {{ i?.addressName }}
                        </li>
                    </div>
                </div>
            </nuxt-link>
        </div>
    </div>
</template>

<style scoped lang='scss'>
input:focus {
    -webkit-appearance: none;
    outline: none;
}
</style>