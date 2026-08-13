<script setup>
import PCBanner from "../../assets/img/产品中心.jpg"
const crumbStore = useBreadcrumbsStore();
const route = useRoute();
/**
 * 页面路由参数
 * slug: [pageNo, pageSize, total, firstGroupId, subGroupId]
 */
const { slug } = route.params;
const menuTreeStore = useMenuTreeStore();

const pageNo = ref(+slug[0]);
const pageSize = +slug[1];
const total = +slug[2];
const firstGroupId = slug[3];
const subGroupId = slug[4];

const banner = PCBanner;
const m_banner =
  "https://0.rc.xiniu.com/g4/M00/43/98/CgAG0mJCygCAHb6RAAmI2duR1AA132.png";

const reserveImg =
  "https://0.rc.xiniu.com/g4/M00/3C/D1/CgAG0mIZ7uqALLkQAAKDNGPKeMU401.jpg";

/** 一级分类 */
const firstMenus = menuTreeStore.value[0].childrenMenus;
/** 二级分类 */
const subMenus = firstMenus.find((i) => i.id == firstGroupId).childrenMenus;
/** 三级分类 */
const allThirdMenus = subMenus.find((i) => i.id == subGroupId).childrenMenus;
const showingThirdMenus = allThirdMenus.slice(
  (pageNo.value - 1) * pageSize,
  pageNo.value * pageSize
);

crumbStore.SET_CRUMBS_LV_2(
  {
    label: firstMenus.find((i) => i.id == firstGroupId).menu,
    path: `/productClass/1/8/1/${firstGroupId}/${
      firstMenus.find((i) => i.id == firstGroupId).childrenMenus[0].id
    }`,
  },
  false
);
crumbStore.SET_CRUMBS_LV_3({
  label: subMenus.find((i) => i.id == subGroupId).menu,
  path: route.path,
});

function handleSubMenuScroll(state) {
  const el = document.querySelector("#proList");

  if (!el) return;
  const displayWidth = el.clientWidth;
  const actualWidth = el.scrollWidth;

  if (state === "next") {
    if (actualWidth - displayWidth - el.scrollLeft >= 30) {
      el.scrollLeft = displayWidth;
    } else {
      el.scrollLeft = 0;
    }
  } else if (state === "prev") {
    if (actualWidth - el.scrollLeft >= 30) {
      el.scrollLeft = el.scrollLeft - displayWidth;
    } else {
      el.scrollLeft = 0;
    }
  }
}

const generateProductClassPageRoutePath = ({
  pageNo,
  pageSize,
  firstGroupId,
  subGroupId,
}) => {
  const total =
    firstMenus
      .find((i) => i.id == firstGroupId)
      .childrenMenus.find((i) => i.id == subGroupId)?.childrenMenus.length ||
    10;
  return `/productClass/${pageNo}/${pageSize}/${total}/${firstGroupId}/${subGroupId}`;
};

const generateProductListPageRoutePath = (id, menuName) => {
  return `/productList/${id}/1/8`;
};

watch(pageNo, async (newV) => {
  await navigateTo({
    path: generateProductClassPageRoutePath({
      pageNo: newV,
      pageSize,
      firstGroupId,
      subGroupId,
    }),
  });
});

useHead({
  title: "产品中心",
});
</script>

<template>
  <div class="products-wrap">
    <div class="banner-wrap">
      <img :src="PCBanner" class="hidden w-full sm:inline-block" alt="" />
      <img :src="m_banner" class="inline-block w-full h-56 sm:hidden" alt="" />
    </div>
    <div class="sticky top-0 z-10 bg-white tabs h-14 xl:h-28 xl:shadow-xl">
      <BreadCrumbs />

      <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
        <ul
          class="flex items-center justify-center w-full h-full xl:mt-8 xl:h-auto"
        >
          <nuxt-link
            v-if="firstMenus"
            :to="
              generateProductClassPageRoutePath({
                pageNo: 1,
                pageSize,
                firstGroupId: i.id,
                subGroupId: i.childrenMenus[0].id,
              })
            "
            v-for="i in firstMenus"
          >
            <li
              :class="[firstGroupId == i.id && 'text-[#225195] font-semibold']"
              class="mx-5 xl:mx-[52px] text-base text-center xl:text-[24px] hover:text-[#225195] cursor-pointer"
            >
              {{ i.menu }}
            </li>
          </nuxt-link>
        </ul>
      </div>
    </div>
    <div class="pro-list bg-[#ececec] overflow-hidden">
      <div
        class="subMenu flex justify-between items-center xl:px-20 border-t xl:border-none border-t-[#c9c9c9] xl:my-5 md:w-[1280px] md:mx-auto"
      >
        <div
          v-if="subMenus && subMenus.length > 3"
          @click="handleSubMenuScroll('prev')"
          class="hidden cursor-pointer prev xl:inline-block"
        >
          <img
            class="w-[24px] is-normal"
            src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGGAB6J_AAAKnvS8BVM757.png"
            alt=""
          />
          <img
            class="w-[24px] is-active hidden"
            src="https://0.rc.xiniu.com/g4/M00/44/39/CgAG0mJGDGSAKcgfAAAKyOTMlp0039.png"
            alt=""
          />
        </div>
        <ul
          id="proList"
          :class="[
            firstMenus && firstMenus.length > 3
              ? ' justify-start'
              : ' justify-center',
          ]"
          class="w-full xl:w-[950px] mx-auto flex flex-wrap xl:flex-nowrap xl:overflow-x-auto xl:text-lg pb-5 xl:pb-0 bg-white xl:bg-inherit"
        >
          <nuxt-link
            :to="
              generateProductClassPageRoutePath({
                pageNo: 1,
                pageSize,
                firstGroupId,
                subGroupId: m.id,
              })
            "
            v-for="m in subMenus.sort((i, j) => i.order - j.order)"
            class="w-1/3 xl:w-auto xl:mx-[32px] xl:last-of-type:mr-0 xl:first-of-type:ml-0 shrink-0 text-center my-[10px] xl:my-2 cursor-pointer hover:text-[#225195]"
          >
            <li :class="[subGroupId == m.id && 'text-[#225195] font-semibold']">
              {{ m.menu }}
            </li>
          </nuxt-link>
        </ul>
        <div
          v-if="subMenus && subMenus.length > 3"
          @click="handleSubMenuScroll('next')"
          class="hidden cursor-pointer next xl:inline-block"
        >
          <img
            class="w-[24px] is-normal"
            src="https://0.rc.xiniu.com/g4/M00/45/CB/CgAG0mJRRqOABUKUAAAEf2TVizg558.png"
            alt=""
          />
          <img
            class="w-[24px] is-active hidden"
            src="https://0.rc.xiniu.com/g4/M00/45/CB/CgAG0mJRRqaAPEfUAAAFk0AmlwE688.png"
            alt=""
          />
        </div>
      </div>
      <div class="w-full">
        <div
          class="list w-full xl:w-[1280px] h-full my-0 p-2 md:p-0 mx-auto grid gap-2 grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
        >
          <nuxt-link
            :to="generateProductListPageRoutePath(p.id, p.menu)"
            v-for="p in showingThirdMenus"
          >
            <div
              class="col-span-1 overflow-hidden bg-white pro-item"
              style="max-height: 325px"
            >
              <div class="overflow-hidden preview">
                <img
                  class="object-fill w-full"
                  :src="p.coverImage ? getImage(p.coverImage) : reserveImg"
                  alt=""
                />
              </div>
              <div
                class="pro-name h-[50px] px-1 flex items-center justify-center flex-col auto-rows-fr text-lg text-center"
              >
                <p
                  class="hover:text-[#004997] w-full hover:font-semibold text-ellipsis overflow-hidden whitespace-nowrap"
                >
                  {{ p.menu }}
                </p>
              </div>
            </div>
          </nuxt-link>
        </div>
      </div>

      <Pagination
        :page-no="pageNo"
        :total="total"
        :page-size="pageSize"
        :route-rule="`/productClass/pageNo/pageSize/total/${firstGroupId}/${subGroupId}`"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
::-webkit-scrollbar {
  display: none;
}

.pro-item {
  cursor: pointer;

  &:hover {
    border: 1px solid #004997;

    .preview {
      img {
        transform: scale(1.1);
        transition: transform 0.6s;
      }
    }
  }
}

.pro-list {
  .prev,
  .next {
    &:hover {
      .is-normal {
        display: none;
      }

      .is-active {
        display: inline-block;
      }
    }
  }
}
</style>
