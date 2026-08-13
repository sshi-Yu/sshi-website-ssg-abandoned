/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:12:51
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-15 14:38:11
 * @FilePath: \ssr-maxvision.com\composables\nav.js
 */
// 获取顶部nav
export const getTopNavData = (data) => {
    // return useHttp.client({
    //     url: "/menu/getTreeMenu",
    //     params: data
    // }).get()
}

// 获取产品菜单
export const getProductTreeNavData = (data) => {
    return http.get({
        url: "/menu/getProductTreeMenu",
    })
}

// 获取行业菜单
export const getSolutionTreeNavData = (data) => {
    return http.get({
        url: "/menu/getScenarioTreeMenu",
    })
}

// 获取服务支持菜单
export const getServiceTreeNavData = (data) => {
    return http.get({
        url: "/menu/getSupportTreeMenu",
    })
}

// 获取关于盛视菜单
export const getAboutTreeNavData = (data) => {
    return http.get({
        url: "/menu/getAboutTreeMenu",
    })
}