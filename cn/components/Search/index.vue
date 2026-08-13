<script setup>
import { Search } from '@element-plus/icons-vue'
import { ElInput, ElIcon } from 'element-plus';
import "element-plus/es/components/icon/style/css"
import "element-plus/es/components/input/style/css"

const emit = defineEmits(["close"])

const input = ref("");

const toResultPage = async () => {
    if (input.value) {
        await navigateTo({
            path: "/searchResult",
            query: {
                keyword: input.value
            }
        })
        hiddenSearch();
    }
}

const hiddenSearch = () => {
    emit("close", false);
}
</script>

<template>
    <div class="search w-full py-3 md:py-12 bg-white">
        <div class="input-wrap w-full px-3 md:w-1/2 mx-auto">
            <el-input @keyup.enter="toResultPage" v-model="input" size="large" class="h-8 md:text-xl md:h-14"
                placeholder="请输入...">
                <template #suffix>
                    <el-icon @click="toResultPage" class="el-input__icon cursor-pointer text-xl md:text-2xl">
                        <search />
                    </el-icon>
                </template>
            </el-input>
        </div>
    </div>
</template>

<style scoped lang='scss'>
:deep(.el-input) {
    .el-input__wrapper {
        box-shadow: none !important;
        border-bottom: 1px solid #ccc;
        // font-size: 1.3rem;

        &:hover {
            box-shadow: none;
        }
    }

}
</style>