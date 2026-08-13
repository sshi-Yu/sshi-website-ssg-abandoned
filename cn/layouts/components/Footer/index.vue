<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:00:52
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-18 14:11:24
 * @FilePath: \ssr-maxvision.com\layouts\components\Footer\index.vue
-->
<script setup>
const props = defineProps({
  tabs: {
    type: Array,
    default: () => [],
  },
});

const footerTabs = ref([]);

const generateRoutePath = (p, c) => {
  if (p.route.includes("productClass"))
    return `/productClass/1/8/${c.childrenMenus.length}/${c.id}/${c.childrenMenus[0].id}`;
  if (p.route.includes("solutionClass"))
    return `/solutionClass/1/8/${c.scenarioList.length}/${c.id}`;
  if (c.route.includes("newsClass"))
    return `/newsClass/${c.childrenMenus[0]?.id || c.id}/1/9`;
  if (p.route.includes("profile") && !c.route.includes("newsClass"))
    return `${c.route}`;
};

let newCenterTabList = {};
props.tabs.forEach((t) => {
  if (t.childrenMenus && t.childrenMenus.length > 0) {
    t.childrenMenus.forEach((i) => {
      if (i.route === "/newsClass") newCenterTabList = i;
    });
  }
});
footerTabs.value = [...props.tabs, newCenterTabList];
</script>

<template>
  <footer id="footer" class="" style="background-color: #262626">
    <div class="footer-con xl:w-[1280px] h-full my-0 mx-auto pt-3 xl:pt-8 px-3 grid grid-cols-3">
      <div class="grid grid-cols-4 col-span-3 lf-nav xl:col-span-2">
        <ul class="" v-for="i in footerTabs">
          <nuxt-link :to="generateRoutePath(i, i.childrenMenus[0])">
            <li class="my-5 text-sm text-white cursor-pointer sup-title xl:text-lg">
              {{ i.menu }}
            </li>
          </nuxt-link>
          <nuxt-link :to="generateRoutePath(i, c)" v-for="c in i.childrenMenus">
            <li class="sub-title text-[#656565] my-2 hidden xl:block cursor-pointer hover:text-white">
              {{ c.menu }}
            </li>
          </nuxt-link>
        </ul>
        <div class="col-span-4 company-about">
          <ul class="grid grid-cols-4 md:grid-cols-8">
            <li class="telephone col-span-4 xl:col-span-3 border-b xl:border-none border-dashed border-[#656565] pb-5">
              <div class="my-3 text-white label">
                <p class="text-sm md:text-base">全国服务热线</p>
              </div>
              <div class="code flex text-[#656565]">
                <div class="w-4 h-4 mr-2 icon md:w-6 md:h-6 md:mr-4">
                  <img class="w-full h-full"
                    src="https://0.rc.xiniu.com/g4/M00/3E/B9/CgAG0mImyHuAA2xsAAAMH6mq-B8729.png" alt="" />
                </div>
                <p class="flex-1 text-sm md:text-lg">4001-800-969</p>
              </div>
            </li>
            <li
              class="address col-span-4 xl:col-span-5 border-b xl:border-none border-dashed border-[#656565] pb-[20px]">
              <div class="my-3 text-white label">
                <p class="text-sm md:text-base">总部地址</p>
              </div>
              <div class="address-det flex text-[#656565]">
                <div class="w-4 h-4 mr-2 icon md:w-6 md:h-6 md:mr-4">
                  <img class="w-full h-full"
                    src="https://0.rc.xiniu.com/g4/M00/3E/B9/CgAG0mImyEOAILWVAAAPC-TTVc8143.png" alt="" />
                </div>
                <p class="text-[13px] md:text-lg flex-1">
                  深圳市南山区高新北四道11号盛视大厦
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="flex-col items-center hidden col-span-1 rt-qrcode xl:flex">
        <div>
          <div class="my-5 text-lg text-white title">
            <p>扫码关注</p>
          </div>
          <img class="w-[156px] h-[156px]" src="../../../assets/img/qrcode.png" alt="" />
        </div>
      </div>
      <div
        class="bottom col-span-full xl:border-t border-t-[#3d3d3d] h-32 md:h-[56px] my-1 xl:mt-8 py-5 flex flex-col md:flex-row items-center text-[#656565] text-sm md:text-sm">
        <div class="mr-2 copyright">
          <p>Copyright © Since 1997 盛视科技股份有限公司</p>
        </div>
        <div class="mx-2 mt-3 cursor-pointer record md:mt-0 hover:text-white">
          <p class="flex gap-2"><img class="w-[27px] h-[17px]" src="../../../assets/img/police.png" alt=""> | <a href="https://beian.mps.gov.cn/#/query/webSearch?code=44030402001363" rel="noreferrer" target="_blank">粤公网安备44030402001363号</a></p>
        </div>
        <div class="mx-2 mt-3 cursor-pointer record md:mt-0 hover:text-white">
          <p>| <a target="_blank" href="https://beian.miit.gov.cn/#/Integrated/index">粤ICP备09136412号-1</a></p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss"></style>
