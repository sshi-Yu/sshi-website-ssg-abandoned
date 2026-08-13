<script setup>
import { nextTick } from 'vue';
import { handleIntoView } from '@/utils/intoView'

const props = defineProps({
    navTabs: {
        type: Array,
        default: () => []
    }
});

const emit = defineEmits(["hidden", "changeDomain"]);
const hiddenAsideNav = () => {
    emit("hidden", false);
}
const toCNDomain = () => {
    emit("changeDomain");
}

const currentUnfold = ref(-1);
const handleCurrentUnfold = (index) => {
    currentUnfold.value = index;
}

const routerToClassPage = (entity) => {
    // navigateTo({
    //     path: entity.route
    // })
}
const routerToListPage = async(p, c) => {
    try {
        if (c.route) {
            await navigateTo({
                path: c.route
            })
            return;
        }
        await navigateTo({
            path: p.route,
            query: {
                type: c.id,
                id: c.id
            }
        })
    } catch (error) {

    } finally {
        hiddenAsideNav();
    }
}

const tabRef = ref();
const homeRef = ref();
const childTabRef = ref();
const handleEleIsIntoView = (entity) => {
    entity.forEach((el, index) => {
        if (el.isIntersecting) {
            // console.log(el.target.children[0]);
            el.target.style.transform = "translateX(0%)";
        } else {
            el.target.style.transform = "translateX(-100%)";
            // el.target.style.opacity = "0";
        }
    })
}

onUpdated(() => {
    nextTick(() => {
        handleIntoView(handleEleIsIntoView, tabRef.value);
        handleIntoView(handleEleIsIntoView, homeRef.value);
        handleIntoView(handleEleIsIntoView, childTabRef.value);
    })
})

</script>

<template>
    <aside id="aside-nav" class="fixed left-0 top-0 flex w-full h-full overflow-y-auto xl:hidden z-50">
        <div class="tabs h-full w-7/12 md:w-5/12 bg-white overflow-y-auto flex flex-col justify-between">
            <ul class=" relative">
                <nuxt-link to="/">
                    <li ref="homeRef" style="line-height: 4rem;transition-delay: 0ms;"
                        class="border-b-2 transition-all duration-700 ease-in-out">
                        <div
                            class="tab-title flex justify-between cursor-pointer hover:bg-[#225195]  hover:text-white px-3">
                            <div class="link">
                                <p style="line-height: 3.5em;">Home</p>
                            </div>
                            <!-- <div class="icon self-center">
                                <img src="../../assets/img/down.png" alt="">
                            </div> -->
                        </div>
                    </li>
                </nuxt-link >
                <li ref="tabRef" @click="routerToClassPage(i)" style="line-height: 4rem; transition-delay: 200ms;"
                    class="border-b-2 transition-all duration-700 ease-in-out" v-for="(i, index) in navTabs">
                    <div @click="handleCurrentUnfold(index)"
                        class="tab-title flex justify-between cursor-pointer hover:bg-[#225195]  hover:text-white px-3">
                        <div class="link">
                            <!-- <nuxt-link to="/">{{ i.menu }}</nuxt-link > -->
                            <p style="line-height: 3.5em;">{{ i.menu }}</p>
                        </div>
                        <div class="icon self-center transition-transform duration-300" :class="[currentUnfold === index ? 'rotate-180' : '']">
                            <img src="../../assets/img/down.png" alt="">
                        </div>
                    </div>
                    <ul :style="{ maxHeight: currentUnfold == index ? '1000px' : '0px' }"
                        class="bg-zinc-100 px-3 transition-all duration-700 overflow-hidden">
                        <li ref="childTabRef" @click.stop="routerToListPage(i, s)" :style="{transitionDelay: `${(+index + 1) * 100}ms`}"
                            v-for="(s, index) in i?.childrenMenus"
                            class="sec-title leading-10 border-b-2 transition-all duration-700 ease-in-out">{{ s.menu }}
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
        <div @click="hiddenAsideNav" class="mask flex-1"></div>
    </aside>
</template>

<style scoped lang='scss'>
.mask {
    background-color: rgba($color: #aaa, $alpha: .3);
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
    transition: transform .3s;
}

.sec-title:last-of-type {
    border: none;
}
</style>