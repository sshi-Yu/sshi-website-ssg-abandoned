<script setup>
import Arrow from "/assets/img/123wdae212ed21.png";
const props = defineProps({
  data: {
    type: Object,
    required: true,
    default: () => ({}),
  },
});

const checked = ref(props.data?.supportSoftwareList?.[0]);

const handleChecked = (menu) => {
  checked.value = menu;
};

const genRoutePath = (id) => {
  return `/support/detail/tools/${id}`
}
</script>

<template>
  <div class="flex">
    <div class="flex flex-col">
      <nuxt-link v-for="i in data?.supportSoftwareList" :to="genRoutePath(i?.id)">
        <div class="flex items-center justify-between cursor-pointer w-[240px] h-11 px-1 hover:bg-[#f7f8fa]"
          :class="{ checked: checked?.id === i?.id }" @mouseover="handleChecked(i)">
          <div class="w-4/5 overflow-hidden break-all text-ellipsis whitespace-nowrap">
            {{ i.name }}
          </div>

          <div :class="{ hidden: checked?.id !== i?.id }">
            <img :src="Arrow" alt="" />
          </div>
        </div>
      </nuxt-link>
    </div>
    <div class="">
      <div class="flex justify-between items-center gap-[92px] px-4 py-3 bg-[#f7f8fa]">
        <div class="flex gap-4">
          <div class="flex-shrink-0 ">
            <img class="w-[62px] h-[62px] rounded-md" :src="getFileStream(checked?.iconFile?.id)" />
          </div>
          <div class="">
            <div>
              <p class="text-lg font-bold">{{ checked?.name }}</p>
            </div>
            <div>
              <p class="describe text-sm text-[#727b8f]" style="line-height: 1.5em;">{{ checked?.describe }}</p>
            </div>
          </div>
        </div>
        <div class="flex-shrink-0 ml-3">
          <img class="w-[135px] h-[88px] rounded-md" v-if="checked?.previewFileList?.length > 0"
            :src="getFileStream(checked?.previewFileList?.[0]?.id)" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.checked {
  background-color: #f7f8fa;
}

.describe {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>