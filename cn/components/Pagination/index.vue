<script setup>
const props = defineProps({
  total: {
    type: Number,
    default: 0,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  pageNo: {
    type: Number,
    default: 1,
  },
  routeRule: {
    type: String, // /xxx/pageNo/pageSize/total/xxx => /xxx/1/10/99/xxx
    default: "",
  },
});

const allPages = Math.ceil(props.total / props.pageSize);

const count = useIsOnMobile().value ? 2 : 5;
</script>

<template>
  <ul class="flex justify-center my-20 pagination">
    <template v-for="i in allPages">
      <nuxt-link
        :to="
          props.routeRule
            .replace('pageNo', props.pageNo - count)
            .replace('pageSize', props.pageSize)
            .replace('total', props.total)
        "
        v-if="Math.abs(props.pageNo - 1) > count && i === 2"
      >
        <div
          class="w-10 h-10 mx-1 leading-10 text-center cursor-pointer hover:text-[#225195] hover:scale-125 pager"
        >
          &lt;&lt;
        </div>
      </nuxt-link>

      <nuxt-link
        v-show="Math.abs(props.pageNo - i) < count || i === 1 || i === allPages"
        :to="
          props.routeRule
            .replace('pageNo', i)
            .replace('pageSize', props.pageSize)
            .replace('total', props.total)
        "
      >
        <li
          class="w-10 h-10 mx-1 leading-10 text-center hover:bg-[#225195] hover:text-white cursor-pointer pager"
          :class="[pageNo == i && 'bg-[#225195] text-white']"
        >
          {{ i }}
        </li>
      </nuxt-link>

      <nuxt-link
        :to="
          props.routeRule
            .replace('pageNo', props.pageNo + count)
            .replace('pageSize', props.pageSize)
            .replace('total', props.total)
        "
        v-if="Math.abs(props.pageNo - allPages) > count && i === allPages - 1"
      >
        <div
          class="w-10 h-10 mx-1 leading-10 text-center cursor-pointer hover:text-[#225195] hover:scale-125 pager"
        >
          &gt;&gt;
        </div>
      </nuxt-link>
    </template>
  </ul>
</template>

<style scoped lang="scss"></style>
