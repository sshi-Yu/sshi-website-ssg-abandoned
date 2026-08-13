<script setup>
import Tools from "./tools.vue";
import Tech from "./tech.vue";
import After from "./after.vue";

const props = defineProps({
  data: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const checked = ref(props.data?.[0]);

const handleHover = (menu) => {
  checked.value = menu;
};

const genRoutePath = (menu) => {
 if(menu.route.includes('tools')) return menu.route + '/1'

 return menu.route
}
</script>

<template>
  <div class="dropdown-con w-[960px] h-full mx-auto my-0 pb-3">
    <div class="h-11">
      <div class="flex items-center h-full gap-14 text-[#181818]"
        style="border-bottom: 1px solid rgba(221, 221, 221, 1)">
        <div v-for="(item, index) in data" :key="index"
          class="h-full flex flex-row items-center gap-2 cursor-pointer hover:text-[#225195]"
          :class="{ checked: checked?.id === item?.id }" @mouseenter="handleHover(item)">
          <nuxt-link :to="genRoutePath(item)">
            <div class="">
              {{ item.menu }}
            </div>
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="mt-1.5">
      <Tools v-if="checked.route.includes('tools')" :data="checked" />
      <Tech v-if="checked.route.includes('tech')" :data="checked" />
      <After v-if="checked.route.includes('after')" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.checked {
  font-weight: 700;
  color: #225195;
  border-bottom: 4px solid #225195;
}
</style>
