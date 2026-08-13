

// 获取产品详情
export const getProductDetailDAta = (data) => {
    return http.post({
        url: `/product/getProductData`,
        body: {
            ids: data
        },
    });
}
 
// 获取产品类别页
export const getProductTypeListByPage = (data) => {
    return http.get({
        url: `/menu/getPageMenus`,
        query: data
    });
}

// 获取产品列表页
export const getProductListByPage = (data) => {
    return http.get({
        url: `/product/getPageProducts`,
        query: data
    })
}