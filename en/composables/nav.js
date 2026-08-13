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

// 获取关于盛视菜单
export const getAboutTreeNavData = (data) => {
    return http.get({
        url: "/menu/getAboutTreeMenu",
    })
}
