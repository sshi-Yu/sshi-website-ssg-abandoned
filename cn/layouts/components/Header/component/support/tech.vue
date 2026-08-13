<script setup>

const props = defineProps({
    data: {
        type: Array,
        required: true,
        default: () => [],
    },
})

const genRoutePath = (id) => {
    return `/support/detail/tech/${id}`
}

</script>

<template>
    <div>
        <div class="flex items-center gap-4">
            <nuxt-link v-for="(i, idx) in data?.childrenMenus" :to="genRoutePath(idx + 1)" class="card flex gap-2.5 w-1/3 px-2.5 py-4 rounded-md">
                <div>
                    <img class="w-[82px] h-[82px]" :src="getImage(i?.coverImage)" />
                </div>
                <div>
                    <div class="text-lg text-[#181818] font-semibold">{{ i?.menu }}</div>
                    <div class="text-sm text-[#727b8f]">{{ i?.describe }}</div>
                </div>
            </nuxt-link>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.card {
    border: 2px solid rgba(255, 255, 255, 0.4);
    background: linear-gradient(136.28deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%);
    background-image: url('/assets/img/u1y21upewdjkas.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    background-size: 100% 100%;
    // box-shadow: 0px 3px 3px 0px rgba(236, 242, 253);
    cursor: pointer;
}
</style>