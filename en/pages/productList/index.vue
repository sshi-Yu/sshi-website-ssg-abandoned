<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/index"

const route = useRoute();
const menuTreeStore = useMenuTreeStore();

// 所有需要用到的的list id
const allProductsClassIds = (
  function handleAllProductClassIds() {
    let tmpArr = [];
    for (const firstLevel of menuTreeStore.value[0].childrenMenus) {
      for (const secondLevel of firstLevel.childrenMenus) {
        for (const thirdLevel of secondLevel.childrenMenus) {
          tmpArr.push(thirdLevel.id);
        }
      }
    }
    return tmpArr;
  }
)()
const resp = ref([]);
const tmpArr = [];
for (const id of allProductsClassIds) {
  const data = await getProductListByPage({
    proId: id,
    pageNo: 1,
    pageSize: 9999,
  });
  tmpArr.push({
    type: id,
    data: data.value.response.records,
  });
}
resp.value = tmpArr;

const pageNo = ref(1);
const pageSize = ref(12);
const total = ref(0);
const productList = ref({});
const productTypeName = ref("");
const productTypeId = ref("");

const getData = async (id) => {
  sessionStorage.setItem("proList-pageNo", pageNo.value);
  const records =
    resp.value.filter(i => i.type === id)[0]?.data;
  if (Array.isArray(records) && records.length > 0) {
    productList.value = records.slice((pageNo.value - 1) * pageSize.value, pageNo.value * pageSize.value);
    total.value = records.length;
  }
};

onMounted(() => {
  if (route.query.id) {
    if (sessionStorage.getItem("proList-pageNo"))
      pageNo.value = +sessionStorage.getItem("proList-pageNo");
    productTypeId.value = route.query.id;
    getData(route.query.id);
    productTypeName.value = route.query.typeName;
  }
});

const routerToProductDetailPage = async (id) => {
  await navigateTo({
    name: "productDetail",
    query: {
      id,
    },
  });
};

watch(() => route.query, (newV) => {
  getData(newV.id);
}, {
  immediate: true,
  deep: true
})

onMounted(() => {
  if (route.query.id) {
    if (sessionStorage.getItem("proList-pageNo"))
      pageNo.value = +sessionStorage.getItem("proList-pageNo");
    productTypeId.value = route.query.id;
    getData(route.query.id);
    productTypeName.value = route.query.typeName;
  }
});

useHead({
  title: "Product Center",
})
</script>

<template>
  <div>
    <div class="max-w-[1280px] mx-auto">
      <div class="md:pb-3">
        <Crumbs />
      </div>
    </div>
    <div class="bg-[#efefef] overflow-hidden">
      <div class="product-list-page-wrap w-full xl:w-[1280px] my-10 mx-auto">
        <div
          class="product-className px-5 text-xl text-center text-[#181818] font-semibold md:text-left md:text-2xl my-5">
          <p>{{ productTypeName }}</p>
        </div>
        <div class="products p-2 md:p-4 grid grid-cols-2 xl:grid-cols-4 gap-2 xl:gap-3">
          <div @click="routerToProductDetailPage(pro.id)"
            class="product-item overflow-hidden bg-white h-[200px] md:h-[316px] grid grid-rows-3"
            v-for="pro in productList">
            <div class="preview overflow-hidden row-span-2 border border-b-0">
              <img class="inline-block w-full" :src="getImage(pro.smallImage)" alt="" />
            </div>
            <div class="pro-name flex items-center justify-center flex-col auto-rows-fr text-xl text-center">
              <p
                class="translate-y-4 hover:text-[#225195] transition-transform duration-500 ease-in text-sm text-[#181818] md:text-xl">
                {{ pro.productName }}
              </p>
              <div
                class="to-learn-more transition-all duration-500 ease-in-out hidden md:flex items-center text-xs xl:text-sm font-normal z-10 translate-y-16">
                <p class="text-[#225195]">MORE</p>
                <div class="icon w-3 h-3 xl:w-4 xl:h-4 self-center mx-3">
                  <img src="../../assets/img/arrow-right_1.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="pagination-wrap w-full overflow-hidden flex justify-center mt-5 mb-8 xl:mt-20 xl:mb-32">
          <el-pagination background layout="prev, pager, next" v-model:current-page="pageNo" :page-size="pageSize"
            :total="total" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-item {
  cursor: pointer;

  .pro-name {
    &>p {
      transform: translateY(0.5rem);
      display: -webkit-box;
      overflow: hidden;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
    }
  }

  @media (min-width: 768px) {
    &:hover {
      .preview {
        img {
          transform: scale(1.1);
          transition: transform 0.6s;
        }
      }

      .pro-name {
        &>p {
          -webkit-line-clamp: 2;
          height: 50px;
          transform: translateY(0.5rem);
        }
      }

      .to-learn-more {
        transform: translateY(0.8rem);
      }
    }
  }
}
</style>
