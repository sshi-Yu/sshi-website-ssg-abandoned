<template>
  <div :class="{
    'card fixed bottom-44 right-0 w-[304.2px] h-[442px] rounded-sm shadow-md bg-white transition-all duration-300 ease-in-out': true,
    [isOnMobile ? show ? '-translate-x-4' : 'translate-x-full' : '-translate-x-4']: true,
  }">
    <div class="absolute top-1/2 -translate-y-5 w-full">
      <div class="">
        <div class="j_t flex justify-center">
          <div class="w-fit py-1 px-2 text-white">简历投递邮箱</div>
        </div>
        <div class="flex flex-col pt-4 pb-2 -mt-3 mx-4 rounded-sm text-sm text-center text-[#102a54] bg-[#f7fbfe]">
          <div class="">
            hrsz@maxvision.com.cn
            <span class="font-semibold">（深圳）</span>
          </div>
          <div class="">
            hrwh@maxvision.com.cn
            <span class="font-semibold">（武汉）</span>
          </div>
        </div>
      </div>
      <div class="flex justify-center mt-4">
        <img class="w-[120px] h-[120px] rounded-sm" src="../../assets/img/websit-qrcode.png" alt="" />
      </div>
    </div>

    <div :class="{
      'tag absolute top-10 right-full text-xs text-white p-1': true,
      hidden: !isOnMobile,
    }" @click="handleShow">
      简历投递
    </div>
  </div>
</template>

<script setup lang="ts">
const isOnMobile = useIsOnMobile();

const show = ref(false);

const handleShow = () => {
  show.value = !show.value;
};
</script>

<style scoped lang="scss">
.card {
  background-image: url("../../assets/img/12e98a7ysh.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.j_t {
  &>div {
    background-image: url("../../assets/img/12asd465adsa35s.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }
}

.tag {
  clip-path: polygon(0 5%, 100% 0, 100% 100%, 0% 95%);
  background-color: #2156a1;
  cursor: pointer;
}
</style>
