<script setup>
import { nextTick } from "vue";
import { handleIntoView } from "../../utils/intoView";

const props = defineProps({
  navTabs: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["hidden", "changeDomain"]);
const hiddenAsideNav = () => {
  emit("hidden", false);
};
const toCNDomain = () => {
  emit("changeDomain");
};

const currentUnfold = ref(-1);
const handleCurrentUnfold = (index) => {
  currentUnfold.value = index;
};

const routerToListPage = async (p, c) => {
  try {
    if (c.route) {
      await navigateTo({
        path: c.route,
      });
      return;
    }
    await navigateTo({
      path: p.route,
      query: {
        type: c.id,
        id: c.id,
      },
    });
  } catch (error) {
  } finally {
    hiddenAsideNav();
  }
};

const generateRoutePath = (p, c) => {
  if (p.route.includes("productClass"))
    return `/productClass/1/8/${c.childrenMenus.length}/${c.id}/${c.childrenMenus[0].id}`;
  if (p.route.includes("solutionClass"))
    return `/solutionClass/1/8/${c.scenarioList.length}/${c.id}`;
  if (c.route.includes("newsClass"))
    return `/newsClass/${c.childrenMenus[0]?.id || c.id}/1/9`;
  if (p.route.includes("profile")) return `${c.route}`;
};
</script>

<template>
  <aside
    id="aside-nav"
    class="fixed top-0 left-0 z-50 flex w-full h-full overflow-y-auto xl:hidden"
  >
    <div
      class="flex flex-col justify-between w-7/12 h-full overflow-y-auto bg-white tabs md:w-5/12"
    >
      <ul class="relative">
        <nuxt-link to="/">
          <li
            ref="homeRef"
            style="line-height: 4rem; transition-delay: 0ms"
            class="transition-all duration-700 ease-in-out border-b-2"
          >
            <div
              class="tab-title flex justify-between cursor-pointer hover:bg-[#225195] hover:text-white px-3"
            >
              <div class="link">
                <p style="line-height: 3.5em">首页</p>
              </div>
              <!-- <div class="self-center icon">
                                <img src="../../assets/img/down.png" alt="">
                            </div> -->
            </div>
          </li>
        </nuxt-link>
        <li
          ref="tabRef"
          style="line-height: 4rem; transition-delay: 200ms"
          class="transition-all duration-700 ease-in-out border-b-2"
          v-for="(i, index) in navTabs"
        >
          <div
            @click="handleCurrentUnfold(index)"
            class="tab-title flex justify-between cursor-pointer hover:bg-[#225195] hover:text-white px-3"
          >
            <div class="link">
              <!-- <router-link to="/">{{ i.menu }}</router-link> -->
              <p style="line-height: 3.5em">{{ i.menu }}</p>
            </div>
            <div
              class="self-center transition-transform duration-300 icon"
              :class="[currentUnfold === index ? 'rotate-180' : '']"
            >
              <img src="../../assets/img/down.png" alt="" />
            </div>
          </div>
          <ul
            :style="{ maxHeight: currentUnfold == index ? '1000px' : '0px' }"
            class="px-3 overflow-hidden transition-all duration-700 bg-zinc-100"
          >
            <nuxt-link
              :to="generateRoutePath(i, s)"
              ref="childTabRef"
              :style="{ transitionDelay: `${(+index + 1) * 100}ms` }"
              v-for="(s, index) in i?.childrenMenus"
              class="leading-10 transition-all duration-700 ease-in-out border-b-2 sec-title"
            >
              <li>
                {{ s.menu }}
              </li>
            </nuxt-link>
          </ul>
        </li>
      </ul>
    </div>
    <div @click="hiddenAsideNav" class="flex-1 mask"></div>
  </aside>
</template>

<style scoped lang="scss">
.mask {
  background-color: rgba($color: #aaa, $alpha: 0.3);
}

.aside-nav-slide-enter-from,
.aside-nav-slide-leave-to {
  transform: translateX(-100%);
}

.aside-nav-slide-enter-to,
.aside-nav-slide-leave-from {
  transform: translateX(0);
}

.aside-nav-slide-enter-active,
.aside-nav-slide-leave-active {
  transition: transform 0.3s;
}

.sec-title:last-of-type {
  border: none;
}
</style>
