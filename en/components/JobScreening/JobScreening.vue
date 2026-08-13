<script setup>
import { timestampToTime_YMD } from '~/utils/timeTransform'

const searchCondition = reactive({
    addressId: 0,
    categoryId: 0,
    expId: 0,
    pubTimeId: 0
})
const jobName = ref("");
const currentShowingJobs = ref([]);
const { screeningCondition, jobs } = useJoin();

const handleSearchCondition = (key, id) => {
    searchCondition[key] = id;
}

const filterCurrentShowingJobs = () => {
    let tmpArr = [...jobs];

    if (searchCondition.addressId !== 0) {
        tmpArr = jobs.filter(i => (searchCondition.addressId == i.address));
    }
    if (searchCondition.categoryId !== 0) {
        tmpArr = jobs.filter(i => (searchCondition.categoryId == i.category));
    }
    if (searchCondition.expId !== 0) {
        tmpArr = jobs.filter(i => (searchCondition.expId == i.exp));
    }
    if (searchCondition.pubTimeId !== 0) {
        tmpArr = jobs.filter(i => {
            const t = Math.abs(+new Date() - i.createTime);

            const min = screeningCondition.pubTime.filter(s => (s.id == searchCondition.pubTimeId))[0].time.min;
            const max = screeningCondition.pubTime.filter(s => (s.id == searchCondition.pubTimeId))[0].time.max;
            return (t > min && t < max);
        });
    }

    currentShowingJobs.value = tmpArr;
}

const filterCurrentShowingJobsByJobName = () => {
    if (!jobName.value || jobName.value.length == 0) {
        currentShowingJobs.value = jobs;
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

const routerTo = async(jobInfo) => {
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
            <div class="search-input-box flex items-center w-full md:h-14 border rounded-full overflow-hidden md:px-5">
                <input v-model="jobName" class="flex-1" placeholder="Please input" type="text" name="search" id="">
                <div @click="filterCurrentShowingJobsByJobName"
                    class="search-btn w-24 md:w-36 text-sm md:text-lg h-8 md:h-10 rounded-full bg-[#225195] text-white text-center 
                    leading-8 md:leading-10 cursor-pointer ml-5">
                    <p class="leading-8 md:leading-10">search</p>
                </div>

            </div>

            <div class="search-conditions p-3 overflow-hidden">
                <ul class="conditons">
                    <li class="flex my-5">
                        <div class="category-name w-[105px] text-sm md::text-base flex-shrink-0">
                            <p>Place of work：</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('addressId', i.id)"
                                :class="[searchCondition.addressId == i.id && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] " v-for="i in screeningCondition.address">
                                {{
                                    i.label
                                }}</p>
                        </div>
                    </li>
                    <li class="flex my-5">
                        <div class="category-name w-[105px] text-sm md::text-base flex-shrink-0">
                            <p>Job category：</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('categoryId', i.id)"
                                :class="[searchCondition.categoryId == i.id && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] "
                                v-for="i in screeningCondition.category">{{
                                    i.label
                                }}</p>
                        </div>
                    </li>
                    <li class="flex my-5">
                        <div class="category-name w-[105px] text-sm md::text-base flex-shrink-0">
                            <p>hands-on background：</p>
                        </div>
                        <div class="category flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('expId', i.id)"
                                :class="[searchCondition.expId == i.id && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] " v-for="i in screeningCondition.exp">{{
                                    i.label
                                }}</p>
                        </div>
                    </li>
                    <li class="flex my-5">
                        <div class="category-name w-[105px] text-sm md::text-base flex-shrink-0">
                            <p>Release time：</p>
                        </div>
                        <div class="pubTime flex flex-wrap text-[#666] text-[13px] md:text-sm">
                            <p @click="handleSearchCondition('pubTimeId', i.id)"
                                :class="[searchCondition.pubTimeId == i.id && 'text-[#225195]  font-semibold']"
                                class="mx-3 cursor-pointer hover:text-[#225195] " v-for="i in screeningCondition.pubTime">
                                {{
                                    i.label
                                }}</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

        <div class="jobs-list">
            <div v-show="currentShowingJobs.length == 0" class="null-tip p-5 bg-white mt-5">
                <p class="text-center">no Data</p>
            </div>
            <div @click="routerTo(i)" class="job mx-2 my-5 py-3 md:py-5 px-3 md:px-14 rounded-md overflow-hidden bg-white"
                v-for="i in currentShowingJobs">
                <div class="job-name flex justify-between">
                    <p class="text-lg md:text-xl font-normal md:font-semibold text-[#225195] cursor-pointer">{{ i.name }}</p>
                    <p class="text-sm md:text-base text-[#666]" style="line-height: 2.2em;">
                    <p class="hidden md:inline-block">Release time：</p>
                    {{ timestampToTime_YMD(i.createTime) }}</p>
                </div>
                <div class="conditions">
                    <ul class="flex my-3 text-sm md:text-base text-[#666]">
                        <li class="mr-3">{{ i.createBy }}</li>
                        <li class="mr-3">{{ screeningCondition.exp.filter(e => e.id == i.exp)[0].label }}</li>
                        <li class="mr-3">{{ screeningCondition.category.filter(e => e.id == i.category)[0].label }}</li>
                        <li class="mr-3">{{ i.education }}</li>
                    </ul>
                    <li class="mr-3 text-sm md:text-base">{{ screeningCondition.address.filter(e => e.id == i.address)[0].label }}</li>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
input:focus {
    -webkit-appearance: none;
    outline: none;
}
</style>