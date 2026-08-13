/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:12:51
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-16 10:44:05
 * @FilePath: \ssr-maxvision.com\composables\product.js
 */
// 获取产品详情
export const getProductDetailData = (data) => {
    return http.post({
        url: `/product/getProductData/${data.id}`,
    });
}

// 获取产品类别页
export const getProductTypeListByPage = (data) => {
    return http.get({
        url: `/product/getPageProducts/${data.menuId}/${data.pageNo}/${data.pageSize}`,
    });
}

// 获取产品列表页
export const getProductListByPage = (data) => {
    return http.get({
        url: `/product/getPageProducts/${data.menuId}/${data.pageNo}/${data.pageSize}`,
    })
}