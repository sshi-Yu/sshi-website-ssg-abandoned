<script setup>
const resp = await getHomepageData();

definePageMeta({
    title: 'Home',
    name: "Home",
    path: "/"
})

useHead({
    title: "Home",
})
</script>

<template>
    <div class="home-wrap">
        <div class="banner-wrap">
            <Banner :imgs="resp.response?.slideShowList" />
        </div>
        <div ref="mainRef" class="main-wrap">
            <HomeMain :intelligent-product-list="resp.response?.intelligentProductList"
                :software-product-list="resp.response?.softwareProductList"
                :algorithm-cloud-service-list="resp.response?.algorithmCloudServiceList"
                :news-list="resp.response?.newsList" :scenario-list="resp.response?.scenarioList" />
        </div>
    </div>
</template>

<style scoped lang='scss'></style>