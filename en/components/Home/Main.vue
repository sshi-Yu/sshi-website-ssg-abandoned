<script setup>
import Product from './Product.vue'
import Solution from './Solution.vue'
import News from './News.vue'

defineProps({
    intelligentProductList: {
        type: Array,
        default: () => []
    },
    softwareProductList: {
        type: Array,
        default: () => []
    },
    algorithmCloudServiceList: {
        type: Array,
        default: () => []
    },
    scenarioList: {
        type: Array,
        default: () => []
    },
    newsList: {
        type: Array,
        default: () => []
    },
})


</script>

<template>
    <div class="home-main">
        <div class="home-main-con py-0">
            <HomeProduct :algorithm-cloud-service="algorithmCloudServiceList" :intelligent="intelligentProductList"
                :software="softwareProductList" />
            <HomeSolution :solutions="scenarioList" />
            <HomeNews :news="newsList" />
        </div>
    </div>
</template>

<style scoped lang='scss'>

</style>