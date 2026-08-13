<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { setActiveTab } from "../../utils/anchor";

const honorImgs = import.meta.globEager("/src/assets/img/honor/*.*");

const banner =
  "https://0.rc.xiniu.com/g4/M00/53/F0/CgAG0mKgZkCAGlpXAAcyN6vVZYw721.jpg";
const m_banner =
  "https://0.rc.xiniu.com/g4/M00/53/F0/CgAG0mKgZk6AFUTEAAT6IRYkyD8030.jpg";

const checkedType = ref("");
const summary = ref("");
const honor = ref("");
const history = ref("");
const resp = await Promise.all([fetchSummary(), fetchHonor(), fetchHistory()])

const { tabs, address, contact, culture } = useProfile();

const scrollTo = (eleId) => {
  checkedType.value = eleId;
  try {
    let tmp = "";
    if (eleId.indexOf("#") >= 0) {
      tmp = eleId;
    } else {
      tmp = `#${eleId}`;
    }
    const ele = document.querySelector(tmp);
    setTimeout(() => {
      ele.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }, 500);
  } catch (error) {
    console.log(error);
  }
};

const honorImgConRef = ref();
let honorImgScrollTimer = null; // 声明计时器变量
const handleHonorImgScroll = (dir, reset) => {
  if (honorImgScrollTimer) return; // 如果计时器已经启动，则退出函数

  if (reset) {
    honorImgConRef.value && (honorImgConRef.value.scrollLeft = 0);
    return;
  }

  if (!honorImgConRef.value) return;
  const eleStyles = document.defaultView.getComputedStyle(honorImgConRef.value);
  const width = +eleStyles["width"].replace("px", "");
  const scrollWidth = honorImgConRef.value.scrollWidth;
  const relativePosition = Math.abs(
    honorImgConRef.value.scrollLeft + width - scrollWidth
  );
  if (dir == "rt") {
    if (relativePosition > 30) {
      honorImgConRef.value.scrollLeft = honorImgConRef.value.scrollLeft + width;
    } else {
      honorImgConRef.value.scrollLeft = 0;
    }
  } else if (dir == "lt") {
    if (relativePosition > 30) {
      honorImgConRef.value.scrollLeft = honorImgConRef.value.scrollLeft - width;
    }
  }

  // 设置计时器，以便在 1 秒后重置
  honorImgScrollTimer = setTimeout(() => {
    honorImgScrollTimer = null;
  }, 1000);
};

let historyTimeScrollTimer = null; // 声明计时器变量
const handleHistoryTimeScroll = (state) => {
  // 如果有正在等待的计时器，则清除它
  if (historyTimeScrollTimer) {
    clearHistoryScrollTimer(historyTimeScrollTimer);
  }

  const el = document.querySelector("#historyTimeWrap");

  const lis = el.querySelectorAll("li");

  if (lis.length === 0) return;

  let selectedLiIndex = currentShowingHistoryIndex.value || 0; // 使用 ref 跟踪所选 <li> 的索引

  if (state === "prev") {
    if (selectedLiIndex > 0) {
      selectedLiIndex--;
    } else {
      selectedLiIndex = lis.length - 1;
    }
  } else if (state === "next") {
    if (selectedLiIndex < lis.length - 1) {
      selectedLiIndex++;
    } else {
      selectedLiIndex = 0;
    }
  }

  // 更新 ref 中的值以便后续操作可以正确处理历史记录
  currentShowingHistoryIndex.value = selectedLiIndex;

  // 滚动容器，以便被选中的 <li> 元素在可视区域内
  const containerWidth = el.offsetWidth;
  const liWidth = lis[selectedLiIndex].offsetWidth;
  const totalWidth = Array.from(lis).reduce(
    (sum, li) => sum + li.offsetWidth,
    0
  );
  const scrollOffset = totalWidth - containerWidth;
  const containerScrollLeft = el.scrollLeft;

  if (scrollOffset) {
    const liOffsetLeft = lis[selectedLiIndex].offsetLeft;
    if (liOffsetLeft > containerWidth || liOffsetLeft < el.scrollLeft) {
      console.log(liOffsetLeft - containerWidth + liWidth);
      el.scrollLeft = liOffsetLeft - containerWidth + liWidth;
    } else if (liOffsetLeft < containerScrollLeft) {
      el.scrollLeft = liOffsetLeft;
    } else {
      el.scrollLeft = 0;
    }
  }

  // 设置计时器，以便在 3 秒后自动触发
  historyTimeScrollTimer = setTimeout(() => {
    handleHistoryTimeScroll("next");
  }, 3000);
};

const clearHistoryScrollTimer = (timer) => {
  clearTimeout(historyTimeScrollTimer);
  historyTimeScrollTimer = null;
};

const currentShowingHistoryIndex = ref(0);
const handleCurrentShowingHistoryIndex = (option, index) => {
  if (index > history.length - 1) {
    currentShowingHistoryIndex.value = 0;
  } else currentShowingHistoryIndex.value = index;
};

const currentCheckedAddressTabIndex = ref(0);
const currentCheckedAddressTab = ref("");
const handleCurrentCheckedAddressTab = (entity, index) => {
  currentCheckedAddressTabIndex.value = index;
  currentCheckedAddressTab.value = entity;
};

const getData = async () => {
  if (!resp.includes(null)) {
    summary.value = resp[0]?.value?.response[0];
    honor.value = resp[1]?.value?.response;
    history.value = resp[2]?.value?.response;
  }
};

watch(resp, newV => {
  if (newV.includes(null)) return;
  getData();
}, {
  deep: true
})

let timer1 = "";
let cancelListener;
onMounted(() => {
  getData();
  currentCheckedAddressTab.value = address[0];
  timer1 = setInterval(() => {
    handleHonorImgScroll("rt");
  }, 5000);

  if (sessionStorage.getItem("anchor")) {
    scrollTo(sessionStorage.getItem("anchor"));
  }
  window.addEventListener("resize", () => {
    handleHonorImgScroll("", true);
  });

  cancelListener = setActiveTab();

  handleCurrentShowingHistoryIndex(undefined, 0);
  // setTimeout(() => {
  //     handleHistoryTimeScroll("next");
  // }, 3000);
});

onBeforeUnmount(() => {
  clearInterval(timer1);
  cancelListener();
});

definePageMeta({
  name: "profile",
  path: "/profile",
})

useHead({
    title: "About Us",
})
</script>

<template>
  <div class="company-profile-page-wrap">
    <div class="company-profile">
      <div class="banner-wrap">
        <img :src="banner" class="w-full hidden md:inline-block" alt="" />
        <img :src="m_banner" class="w-full md:hidden inline-block" alt="" />
      </div>
      <div class="tabs hidden md:block shadow-xl h-20 xl:h-32 sticky top-0 bg-white z-20">
        <Crumbs class="mt-0" />

        <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
          <ul class="w-full h-full xl:h-auto xl:mt-[20px] flex justify-around flex-wrap items-center">
            <li :anchor-point-target="i.targetEleId" v-for="i in tabs" @click="scrollTo(i.targetEleId)" :class="[
              checkedType == i.targetEleId && 'text-[#225195] font-semibold',
            ]" class="_tab w-1/3 xl:w-[210px] my-2 text-base text-center xl:text-2xl hover:text-[#225195] cursor-pointer">
              {{ i.tabName }}
            </li>
          </ul>
        </div>
      </div>
      <div id="intro" class="intro w-full px-5 xl:px-0 xl:w-[1280px] mx-auto">
        <div class="title mx-auto">
          <p>Company profile</p>
        </div>
        <div v-if="summary" class="con-wrap">
          <div class="con mx-auto my-5 overflow-hidden">
            <div class="thumbnail">
              <img :src="getImage(summary.image)" alt="" />
            </div>
            <div class="text text-sm md:text-lg text-[#181818] my-5 xl:my-10">
              <span v-html="summary.text"> </span>
            </div>
          </div>
        </div>
      </div>

      <div id="honor" class="honor">
        <div class="title w-full px-5 xl:px-0 xl:w-[1280px] mx-auto my-5 xl">
          <p>Company honor</p>
        </div>
        <div v-if="honor" class="con-wrap flex items-center py-[30px] xl:py-[100px] bg-white md:bg-[#edf2f8]">
          <div class="con w-11/12 xl:w-[1280px] px-5 xl:px-10 mx-auto flex justify-between items-center">
            <div @click="handleHonorImgScroll('lt')"
              class="arrow-lt md:w-10 md:h-10 flex justify-center items-center p-1 rounded-full bg-white hover:bg-[#235295] -translate-x-5 hover:scale-110 cursor-pointer">
              <img class="is-default w-[20px]" src="../../assets/img/arrow-right.png" alt="" />
              <img class="is-focus w-[20px] rotate-180 hidden" src="../../assets/img/white_arrow-right_2@2x.png" alt="" />
            </div>
            <div ref="honorImgConRef" class="honor-imgs xl:mx-5 overflow-x-auto flex flex-1">
              <div class="img-wrap bg-white flex-shrink-0 mx-3 flex" v-for="img in honor">
                <img :src="getImage(img.image)" class="object-cover" alt="" />
              </div>
            </div>
            <div @click="handleHonorImgScroll('rt')"
              class="arrow-lt md:w-10 md:h-10 flex justify-center items-center p-1 rounded-full bg-white hover:bg-[#235295] translate-x-5 hover:scale-110 cursor-pointer">
              <img class="is-default w-[20px] rotate-180" src="../../assets/img/arrow-right.png" alt="" />
              <img class="is-focus w-[20px] hidden" src="../../assets/img/white_arrow-right_2@2x.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div id="culture" class="culture xl:py-[30px]">
        <div class="title w-full px-5 xl:px-0 xl:w-[1280px] mx-auto">
          <p>Corporate culture</p>
        </div>
        <div class="con-wrap">
          <div class="con w-full px-5 xl:px-[60px] xl:w-[1280px] mx-auto flex justify-center flex-wrap">
            <div class="item w-full xl:w-[542px] my-5 flex" v-for="i in culture">
              <div class="img w-20 h-20 xl:w-24 xl:h-24">
                <img :src="i.url" class="object-cover" alt="" />
              </div>
              <div class="text flex-1 ml-5 md:ml-10">
                <div class="text-title text-[#225195] xl:text-black xl:text-[24px] xl:font-semibold my-[8px]">
                  <p>{{ i.title }}</p>
                </div>
                <span>
                  <p class="my-[8px] text-sm text-[#484848]" style="line-height: 1.3em" v-for="msg in i.msg">
                    {{ msg }}
                  </p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="history" class="history py-3 md:py-10 bg-white md:bg-[#edf2f8]">
        <div class="title w-full px-5 xl:px-0 xl:w-[1280px] mx-auto">
          <p>Company history</p>
        </div>
        <div class="con-wrap" v-if="history">
          <div class="con w-full px-2 xl:px-0 xl:w-[1280px] mx-auto">
            <div @mouseenter="clearHistoryScrollTimer(historyTimeScrollTimer)"
              class="history-card min-h-[520px] md:min-h-[430px] md:h-[430px] rounded-xl overflow-hidden flex flex-col xl:flex-row my-5 md:my-10 bg-white border-l border-b border-r md:border-none">
              <div class="img xl:w-1/2 flex items-center">
                <img class="w-full h-full" :src="getImage(history[currentShowingHistoryIndex].image)" alt="" />
              </div>
              <div class="desc h-full overflow-hidden xl:w-1/2 md:p-8 px-6 md:px-16 bg-[#fcfcfc]">
                <div
                  class="year text-[30px] overflow-hidden pt-5 md:pt-0 md:text-[80px] xl:text-[120px] xl:font-semibold my-3"
                  style="color: #225195">
                  <p style="line-height: 1.5em">
                    {{ history[currentShowingHistoryIndex].title }}
                  </p>
                </div>
                <div class="desc-title md:text-[23px] md:font-semibold my-3">
                  <p>{{ history[currentShowingHistoryIndex].subtitle }}</p>
                </div>
                <div class="desc-con text-sm text-zinc-600" v-html="history[currentShowingHistoryIndex].text"></div>
              </div>
            </div>
            <div class="timeline max-w-[1200px] mx-auto flex items-center text-lg md:mt-14 md:mb-9">
              <div @click="handleHistoryTimeScroll('prev')" class="arrow-lt hover:scale-110 cursor-pointer flex">
                <img class="w-[24px] is-default"
                  src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGGAB6J_AAAKnvS8BVM757.png" alt="" />
                <img class="hidden w-[24px] is-focus"
                  src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGSAKcgfAAAKyOTMlp0039.png" alt="" />
              </div>
              <ul id="historyTimeWrap"
                class="flex-1 mx-12 md:mx-5 px-2 flex justify-start text-[#666666] overflow-x-auto">
                <li
                  class="w-1/3 md:w-auto md:mx-6 text-center flex-shrink-0 text-base cursor-pointer hover:scale-105 hover:text-[#225195]"
                  @click="handleCurrentShowingHistoryIndex(_, index)" :class="[
                    i.title == history[currentShowingHistoryIndex].title &&
                    'scale-125 text-[#225195]',
                  ]" v-for="(i, index) in history">
                  <p>{{ i.title }}</p>
                </li>
              </ul>
              <div @click="handleHistoryTimeScroll('next')" class="arrow-lt hover:scale-110 cursor-pointer flex">
                <img class="w-[24px] rotate-180 is-default"
                  src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGGAB6J_AAAKnvS8BVM757.png" alt="" />
                <img class="hidden w-[24px] rotate-180 is-focus"
                  src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGSAKcgfAAAKyOTMlp0039.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="contact" class="contact py-5 md:py-10">
        <div class="title w-full px-5 text-lg xl:px-0 xl:w-[1280px] mx-auto">
          <p>Contact us</p>
        </div>
        <div class="con-wrap">
          <div class="con w-full px-5 xl:px-0 xl:w-[1280px] mx-auto flex flex-col flex-wrap">
            <div class="sub-title text-center md:text-left md:text-lg mb-5">
              <p>
                Provide you with professional problem-solving, service
                consulting and other one-to-one services
              </p>
            </div>
            <div class="_con xl:px-10 xl:py-[50px] flex flex-wrap justify-center">
              <div class="contact-item my-2 xl:my-0 py-2 w-full xl:w-1/2 flex items-center" v-for="i in contact">
                <div class="icon w-10 h-10 flex-shrink-0 xl:w-16 xl:h-16 xl:mx-10 ml-6">
                  <img class="" :src="i.icon" alt="" />
                </div>
                <div class="text ml-6">
                  <div class="type text-[#666]">
                    <p>{{ i.type }}</p>
                  </div>
                  <div class="msg text-lg xl:text-[32px]">
                    <p>{{ i.msg }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="address" class="address">
        <div class="title w-full px-5 xl:px-0 xl:w-[1280px] mx-auto">
          <p>Area address</p>
        </div>
        <div class="con w-full px-5 xl:px-0 xl:w-[1280px] mx-auto">
          <!-- <iframe class="ueditor_baidumap" :src="currentCheckedAddressTab.iframeLink" style="width: 100%" frameborder="0"
            width="1280" height="344"></iframe> -->
          <div class="address-tabs-wrap grid grid-cols-3 gap-3">
            <div @click="handleCurrentCheckedAddressTab(add, index)"
              class="address-tab xl:col-span-1 col-span-3 h-52 xl:my-5 px-8 py-6 border cursor-pointer first-of-type:ml-0 last-of-type:mr-0"
              :class="[
                currentCheckedAddressTabIndex == index && 'address-tab-checked',
              ]" v-for="(add, index) in address">
              <ul>
                <li class="text-xl mb-3">{{ add.title }}</li>
                <li class="mb-5 text-zinc-600">{{ add.addressDet }}</li>
                <li class="flex justify-between text-zinc-600">
                  <p class="mail w-0 md:w-auto overflow-hidden">
                    <!-- PostCode： {{ add.mail }} -->
                  </p>
                  <p class="phone text-[#225195]">
                    {{ add.phone }}
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div
            class="feedback my-10 border flex flex-col xl:flex-row items-center text-center pb-5 xl:h-[347px] md:px-16 overflow-hidden min-h-[15rem] md:min-h-[18rem]">
            <div class="lt w-full">
              <div class="text-center text-lg text-[#181818] md:text-[32px] my-8">
                <p>Suggestions and feedback</p>
              </div>
              <div class="msg w-full flex">
                <div class="icon w-16 h-16 hidden xl:inline-block">
                  <img src="https://0.rc.xiniu.com/g4/M00/3F/8D/CgAG0mIq6UiAHra_AAAWJ9QUVfM656.png" alt="" />
                </div>
                <div class="text text-left w-full sm:ml-8 flex flex-col justify-around">
                  <p class="text-sm md:text-base text-center xl:text-left text-[#666]">
                    Send to email (customer service feedback within 24 hours of
                    working day)
                  </p>
                  <p class="text-lg text-center xl:text-left md:text-[28px]">
                    maxvision@maxvision.com.cn
                  </p>
                </div>
              </div>
            </div>
            <div class="rt sm:w-[1280px] text-center xl:text-right text-lg xl:text-[27px] xl:pt-14 mt-10">
              <p class="md:my-3 text-[#225195]">Focus on user experience</p>
              <p class="md:my-3 text-[#225195]">
                Shengshi listens attentively to every voice
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.company-profile-page-wrap {
  & *::-webkit-scrollbar {
    display: none;
  }

  .company-profile {
    .title {
      margin: 30px 0 20px 0;

      p {
        text-align: center;
        font-size: 18px;
        font-weight: 400;
      }
    }
  }

  @media (min-width: 1280px) {
    .company-profile {
      .title {
        margin: 20px auto;

        p {
          text-align: left;
          font-weight: 600;
          font-size: 32px;
          color: #181818;
        }
      }
    }
  }

  .contact {
    @media (min-width: 768px) {
      ._con {
        background: linear-gradient(270deg,
            rgba(255, 255, 255, 0),
            rgba(0, 73, 151, 0.09));
      }
    }

    @media (max-width: 767px) {
      .contact-item {
        background: url("https://0.rc.xiniu.com/g4/M00/3A/2E/CgAG0mILlVmAIW0rAABl866qPvM291.jpg");
      }
    }
  }

  .address {
    .address-tab {
      @media (max-width: 767px) {
        background: url("https://0.rc.xiniu.com/g4/M00/3A/2E/CgAG0mILg9CAZ2vCAAAYjSBa15A255.jpg");
      }

      @media (min-width: 768px) {
        background: linear-gradient(270deg,
            rgba(0, 73, 151, 0.09),
            rgba(255, 255, 255, 0));
      }

      &-checked {
        position: relative;
        border: 1px solid #000;

        // &::before {
        //   content: "";
        //   position: absolute;
        //   width: 12px;
        //   height: 6px;
        //   background-color: #000;
        //   top: 0;
        //   left: 50%;
        //   transform: translate(-50%, -100%);
        //   clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
        // }
      }
    }

    .feedback {
      @media (max-width: 767px) {
        background: #fff;
      }

      @media (min-width: 768px) {
        background: linear-gradient(270deg,
            rgba(0, 73, 151, 0.09),
            rgba(255, 255, 255, 0));
      }
    }
  }

  .honor {

    .arrow-lt,
    .arrow-rt {
      &:hover {
        img.is-default {
          display: none;
        }

        img.is-focus {
          display: inline-block;
        }
      }
    }
  }

  .history {
    .con-wrap {
      .desc {
        &>* {
          transition: all 0.5s ease-in-out;
        }

        .desc-con {
          display: -webkit-box;
          overflow: hidden;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
        }

        &:hover {
          .year {
            font-size: 60px;
            margin-top: -20px;
          }

          .desc-title {
            margin-top: -15px;
            font-size: 20px;
          }

          .desc-con {
            -webkit-line-clamp: 20;
          }
        }
      }
    }
  }

  .img-wrap {
    width: calc(100% - 1.5rem);

    @media (min-width: 1280px) {
      width: calc(25% - 1.5rem);
    }

    @media (min-width: 768px) and (max-width: 1279px) {
      width: calc(33% - 1.5rem);
    }

    @media (min-width: 640px) and (max-width: 767px) {
      width: calc(50% - 1.5rem);
    }
  }

  .timeline {
    .arrow-lt {
      &:hover {
        .is-default {
          display: none;
        }

        .is-focus {
          display: inline-block;
        }
      }
    }
  }
}
</style>
