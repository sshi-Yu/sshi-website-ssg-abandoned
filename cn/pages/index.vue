<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 11:20:31
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-15 14:50:47
 * @FilePath: \ssr-maxvision.com\pages\index.vue
-->
<script setup>
const resp = await getHomepageData();

definePageMeta({
    title: '首页',
    name: "Home",
    path: "/"
})

useHead({
    title: "首页",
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
                :algorithm-cloud-service-list="resp.response?.algorithmCloudServiceList" :news-list="resp.response?.newsList"
                :scenario-list="resp.response?.scenarioList" />
        </div>
    </div>
</template>

<style scoped lang='scss'></style>