<script setup>

const crumbsStore = useBreadcrumbsStore();
const emit = defineEmits("callback");

const routerTo = async(e) => {
    await navigateTo({
        path: e.path,
        query: e.params
    })
}
</script>

<template>
    <div class="bread-crumbs mt-5 mx-auto hidden xl:block md:w-[1280px] text-[#444]">
        <ul class="flex">
            <li v-show="crumbsStore._crumbs.value.get(k)?.label" :key="k"
                v-for="k in crumbsStore._crumbs.value.keys()" class="crumbs mx-1 cursor-pointer hover:text-[#225195]">
                <a @click="routerTo(crumbsStore._crumbs.value.get(k))">
                    <p class=" overflow-hidden text-ellipsis whitespace-nowrap" style="max-width: 250px;">{{
                        crumbsStore._crumbs.value.get(k)?.label }}</p>
                </a>
            </li>
        </ul>
    </div>
</template>

<style scoped lang='scss'>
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