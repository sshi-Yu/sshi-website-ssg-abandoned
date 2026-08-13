<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-01 10:45:56
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-17 13:27:33
 * @FilePath: \ssr-maxvision.com\components\BreadCrumbs\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
const crumbsStore = useBreadcrumbsStore();
const emit = defineEmits("callback");

const routerTo = async (e) => {
 
  console.log(e);
};

watch( crumbsStore._crumbs, newV => {
  console.log(newV);
})
</script>

<template>
  <div
    class="bread-crumbs mt-5 mx-auto hidden xl:block md:w-[1280px] text-[#444]"
  >
    <ul class="flex">
      <li
        v-show="crumbsStore._crumbs.value.get(`level_${k}`)?.label"
        :key="k"
        v-for="k in Array.from(crumbsStore._crumbs.value.keys())
          .map((i) => i.split('_')[1])
          .sort((a, b) => a - b)"
        class="crumbs mx-1 cursor-pointer hover:text-[#225195]"
      >
        <nuxt-link :to="crumbsStore._crumbs.value.get(`level_${k}`)?.path">
          <p
            class="overflow-hidden text-ellipsis whitespace-nowrap"
            style="max-width: 250px"
          >
            {{ crumbsStore._crumbs.value.get(`level_${k}`)?.label }}
          </p>
        </nuxt-link>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.bread-crumbs {
  .crumbs:not(:first-of-type) {
    p {
      &::before {
        content: " > ";
        color: #aaa;

        &:hover {
          color: #aaa;
        }
      }
    }
  }
}
</style>
