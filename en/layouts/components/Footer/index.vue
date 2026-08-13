<script setup>
const props = defineProps({
    tabs: {
        type: Array,
        default: () => []
    }
})

const footerTabs = ref([]);

const routerToClassPage = async (entity) => {
    // await navigateTo({
    //     path: entity.route
    // })
}
const routerToListPage = async (p, c) => {
    if (c && c.route && c.route.indexOf(":") >= 0) { // 传参
        const path = c.route.substring(c.route.indexOf("/"), c.route.lastIndexOf(":"));
        // console.log(path);
        const queryData = c.id;
        await navigateTo({
            path,
            query: {
                id: queryData
            }
        })
        return;
    }
    if (c.route) {
        await navigateTo({
            path: c.route
        })
        return;
    }
    await navigateTo({
        path: p.route,
        query: {
            type: c.id,
            id: c.id
        }
    })
}

let newCenterTabList = {};
props.tabs.forEach(t => {
    if (t.childrenMenus && t.childrenMenus.length > 0) {
        t.childrenMenus.forEach(i => {
            if (i.route === "/newsClass") newCenterTabList = i;
        })
    }
})
footerTabs.value = [...props.tabs, newCenterTabList];

</script>

<template>
    <footer id="footer" class=" " style=" background-color: #262626;">
        <div class="footer-con xl:w-[1280px] h-full my-0 mx-auto pt-3 xl:pt-8 px-3 grid grid-cols-3">
            <div class="lf-nav col-span-3 xl:col-span-2 grid grid-cols-4">
                <ul class="" v-for="i in footerTabs">
                    <li @click="routerToClassPage(i)" class="sup-title cursor-pointer text-white text-sm xl:text-lg my-5">{{
                        i.menu
                    }}</li>
                    <li @click="routerToListPage(i, c)"
                        class="sub-title text-[#656565] my-2 hidden xl:block cursor-pointer hover:text-white"
                        v-for="c in i.childrenMenus">{{ c.menu }}
                    </li>
                </ul>
                <div class="company-about col-span-4">
                    <ul class="grid grid-cols-4 md:grid-cols-8">
                        <li
                            class="telephone col-span-4 xl:col-span-3 border-b xl:border-none border-dashed border-[#656565] pb-5">
                            <div class="label my-3 text-white">
                                <p class="text-sm md:text-base">National Service Hotline</p>
                            </div>
                            <div class="code flex text-[#656565]">
                                <div class="icon w-4 md:w-6 h-4 md:h-6 mr-2 md:mr-4">
                                    <img class="w-full h-full"
                                        src="https://0.rc.xiniu.com/g4/M00/3E/B9/CgAG0mImyHuAA2xsAAAMH6mq-B8729.png" alt="">
                                </div>
                                <p class="text-sm md:text-lg flex-1">4001-800-969</p>
                            </div>
                        </li>
                        <li
                            class="address col-span-4 xl:col-span-5 border-b xl:border-none border-dashed border-[#656565] pb-[20px]">
                            <div class="label my-3 text-white">
                                <p class="text-sm md:text-base">Headquarters address</p>
                            </div>
                            <div class="address-det flex text-[#656565]">
                                <div class="icon w-4 md:w-6 h-4 md:h-6 mr-2 md:mr-4">
                                    <img class="w-full h-full" src="https://0.rc.xiniu.com/g4/M00/3E/B9/CgAG0mImyEOAILWVAAAPC-TTVc8143.png
                                            " alt="">
                                </div>
                                <p class="text-[13px] md:text-lg flex-1">42nd, 43rd and 45th floors, block a, Xinhao e
                                    capital, 7018 CaiTian Road, Futian District, Shenzhen </p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="rt-qrcode col-span-1 hidden flex-col items-center xl:flex">
                <div>
                    <div class="title text-white text-lg my-5">
                        <p>WeChat</p>
                    </div>
                    <img src="@/assets/img/qrcode.png" alt="">
                </div>
            </div>
            <div class="bottom col-span-full xl:border-t border-t-[#3d3d3d] h-32 md:h-[56px] my-1 xl:mt-8 py-5
                flex flex-col md:flex-row items-center text-[#656565] text-sm md:text-sm">
                <div class="copyright mr-2">
                    <p>Copyright © Since 1997 Maxvision Technology Co. Ltd</p>
                </div>
                <div class="record mx-2 mt-3 md:mt-0 cursor-pointer hover:text-white">
                    <p>| Yue Gong Wang an Bei No. 44030402001363</p>
                </div>
                <div class="record mx-2 mt-3 md:mt-0 cursor-pointer hover:text-white">
                    <p>| Yue ICP Bei No. 09136412</p>
                </div>
                <!-- <div class="map mx-2 cursor-pointer hover:text-white">
                                                                        <p>| 网站地图</p>
                                                                    </div> -->
            </div>
        </div>
    </footer>
</template>

<style scoped lang='scss'></style>