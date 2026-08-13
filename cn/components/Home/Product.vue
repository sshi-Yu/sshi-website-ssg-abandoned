<script setup>
import { handleIntoView } from "../../utils/intoView";

const props = defineProps({
  intelligent: {
    type: Array,
    default: () => [],
  },
  software: {
    type: Array,
    default: () => [],
  },
  algorithmCloudService: {
    type: Array,
    default: () => [],
  },
});

const menuTreeStore = useMenuTreeStore();
const menuType = menuTreeStore.value[0]?.childrenMenus;

const productRef = ref();
const handleEleIsIntoView = (entity) => {
  entity.forEach((el) => {
    if (el.isIntersecting) {
      el.target.style.transform = "translateY(0%)";
      el.target.style.opacity = "1";
    } else {
      //   el.target.style.transform = "translateY(120%)";
      //   el.target.style.opacity = "0";
    }
  });
};

const productsCurrentShowing = ref([]);
const selectedType = ref();
const handleProductsCurrentShowing = (type) => {
  selectedType.value = type;
  let tmpArr = [];
  if (type == 0) {
    tmpArr = props.intelligent;
  } else if (type == 1) {
    tmpArr = props.software;
  } else if (type == 2) {
    tmpArr = props.algorithmCloudService;
  } else tmpArr = props.intelligent;

  const hasDesc = [];
  const notHasDesc = [];
  tmpArr.forEach((i) => (i.describe ? hasDesc.push(i) : notHasDesc.push(i)));
  productsCurrentShowing.value = [...hasDesc, ...notHasDesc];
  nextTick(() => {
    handleIntoView(handleEleIsIntoView, productRef.value);
  });
};

const generateRoutePath = (entity) => {
  const menu = menuType[selectedType.value];
  if (entity.route.includes("productClass")) {
    return `/productClass/1/8/1/${menu.id}/${entity.id}`;
  }
  if (entity.route.includes("productList")) {
    return `/productList/${entity.id}/1/8`;
  }
};

onMounted(() => {
  handleProductsCurrentShowing(0);
});
</script>

<template>
  <div class="plate-wrap">
    <div
      class="plate-title px-5 xl:w-[1280px] xl:px-0 my-0 mx-auto xl:flex justify-between items-center mb-[1.8rem]"
    >
      <div class="mb-3 font-bold sup-title xl:text-3xl xl:mb-0">
        <p>产品中心</p>
      </div>
      <div class="sub-title xl:text-lg">
        <ul class="flex justify-around">
          <li
            v-for="(i, idx) in menuType"
            :class="[selectedType == idx && 'text-[#174A92] font-semibold']"
            class="xl:mx-8 cursor-pointer hover:text-[#174A92]"
            @click="handleProductsCurrentShowing(idx)"
          >
            {{ i.menu }}
          </li>
        </ul>
      </div>
    </div>
    <div class="plate-con">
      <div
        class="plate-product md:w-5/6 xl:w-[1280px] my-0 mx-3 md:mx-auto grid grid-cols-2 xl:grid-cols-4 gap-[10px]"
      >
        <nuxt-link
          :to="generateRoutePath(pro)"
          v-for="pro in productsCurrentShowing"
          :key="pro.id"
          class="relative overflow-hidden cursor-pointer product-item h-52 xl:h-80"
          :class="[pro.coverImageSize === '1' ? 'col-span-2' : 'col-span-1']"
        >
          <div
            ref="productRef"
            class="h-full transition-all duration-1000 ease-in-out delay-200 product-item-con"
            style="transform: translateY(100%); opacity: 0"
          >
            <div class="h-full preview">
              <img
                class="w-full h-full transition-transform duration-300"
                :src="getImage(pro.contentImage)"
                alt=""
              />
            </div>
            <div class="absolute about top-8 left-4 md:left-8">
              <div class="mb-3 text-xl font-bold text-white title xl:text-3xl">
                <p>{{ pro.menu }}</p>
              </div>
              <div class="text-sm desc text-zinc-400 xl:text-md">
                <p
                  class="flex"
                  v-html="pro.describe.replace(/\n/g, '<br/>')"
                ></p>
              </div>
            </div>
            <div
              class="absolute z-10 items-center hidden mt-10 text-white transition-all duration-300 ease-in opacity-0 to-learn-more bottom-2 left-10 md:flex text-md xl:text-md"
            >
              <p class="hover:underline">进一步了解</p>
              <div
                class="self-center w-6 h-6 mx-3 transition-transform duration-300 ease-in-out icon xl:w-6 xl:h-6"
              >
                <img src="../../assets/img/white_arrow-right_2.png" alt="" />
              </div>
            </div>
            <div class="transition-all duration-300 opacity-0 mask"></div>
          </div>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-item {
  .mask {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70%;
    background: linear-gradient(rgba(255, 255, 255, 0), rgba(0, 0, 0, 0.8));
  }

  &:hover {
    .preview img {
      transform: scale(1.1);
    }

    .to-learn-more {
      opacity: 1;
      bottom: 1.6rem;

      &:hover {
        .icon {
          transform: translateX(10px);
        }
      }
    }

    .mask {
      opacity: 1;
    }
  }
}

.bottom-tranlate-to-top {
  transform: translateY(0%);
}

.top-tranlate-to-bottom {
  transform: translateY(100%);
}
</style>
