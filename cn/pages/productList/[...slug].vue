<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";
import "element-plus/es/components/pagination/style/index";

const route = useRoute();
const crumbStore = useBreadcrumbsStore();
const menuTreeStore = useMenuTreeStore();
/** 页面路由参数 - [menuId, pageNo, pageSize] */
const { slug } = route.params;

const menuId = slug[0];
const pageNo = ref(+slug[1]);
const pageSize = +slug[2];

const findLeaf = (tree, targetId, path = []) => {
  if (tree.id === targetId) {
    return [...path, { ...tree }];
  }
  const list =
    tree?.productList && tree?.productList?.length > 0
      ? tree.productList || []
      : tree.childrenMenus || [];
  for (const child of list) {
    const res = findLeaf(child, targetId, [...path, tree]);
    if (res) return res;
  }

  return null;
};
const crumbs = findLeaf(menuTreeStore.value[0], menuId);

const fName = crumbs[1].menu;
const sName = crumbs[2].menu;
const tName = crumbs[3].menu;

const { records: productList, total } = (
  await getProductListByPage({
    pageNo: pageNo.value,
    pageSize,
    menuId,
  })
)?.value?.response;
crumbStore.SET_CRUMBS_LV_2(
  {
    label: fName,
    path: `/productClass/1/8/1/${crumbs[1].id}/${crumbs[1].childrenMenus[0].id}`,
  },
  false
);
crumbStore.SET_CRUMBS_LV_3({
  label: sName,
  path: `/productClass/1/8/1/${crumbs[1].id}/${crumbs[2].id}`,
});
crumbStore.SET_CRUMBS_LV_4({
  label: tName,
  path: route.path,
});

useHead({
  title: "产品中心",
});
</script>

<template>
  <div>
    <div class="max-w-[1280px] mx-auto">
      <div class="sm:pb-3">
        <Crumbs />
      </div>
    </div>
    <div class="bg-[#efefef] overflow-hidden">
      <div class="product-list-page-wrap w-full xl:w-[1280px] my-10 mx-auto">
        <div
          class="product-className px-5 text-xl text-[#181818] font-semibold text-center md:text-left md:text-2xl my-5"
        >
          <p>{{ tName }}</p>
        </div>
        <div
          class="grid grid-cols-2 gap-2 p-2 products md:p-4 xl:grid-cols-4 xl:gap-3"
        >
          <nuxt-link
            :to="`/productDetail/${pro.id}`"
            v-for="pro in productList"
          >
            <div
              class="product-item overflow-hidden bg-white h-[200px] sm:h-[316px] grid grid-rows-3"
            >
              <div class="row-span-2 overflow-hidden border border-b-0 preview">
                <img
                  class="inline-block w-full"
                  :src="getImage(pro.smallImage)"
                  alt=""
                />
              </div>
              <div
                class="flex flex-col items-center justify-center text-xl text-center pro-name auto-rows-fr"
              >
                <p
                  class="translate-y-4 hover:text-[#225195] transition-transform duration-500 ease-in text-sm md:text-xl"
                >
                  {{ pro.productName }}
                </p>
                <div
                  class="z-10 items-center hidden text-xs font-normal transition-all duration-500 ease-in-out translate-y-16 to-learn-more md:flex xl:text-sm"
                >
                  <p class="text-[#225195]">进一步了解</p>
                  <div class="self-center w-3 h-3 mx-3 icon xl:w-4 xl:h-4">
                    <img src="../../assets/img/arrow-right_1.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </nuxt-link>
        </div>

        <Pagination
          :page-no="pageNo"
          :total="total"
          :page-size="pageSize"
          :route-rule="`/productList/${menuId}/pageNo/pageSize`"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-item {
  cursor: pointer;

  &:hover {
    .preview {
      img {
        transform: scale(1.1);
        transition: transform 0.6s;
      }
    }

    .pro-name {
      & > p {
        transform: translateY(0.5rem);
      }
    }

    .to-learn-more {
      transform: translateY(0.8rem);
    }
  }
}
</style>
