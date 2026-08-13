import http from "../utils/http"

// 获取首页信息
export const getHomepageData = (data) => {
    return http.get({
        url: "/home/getHomePageData",
        query: data
    })

}

// 获取图片数据流
export const getImage = (data) => {
    // return `http://maxvision.eicp.net:52800/ows_en/fileManage/view.proxy/${data}`
    return `/ens/view.proxy/${data}`
}

// 下载
export const download = (data) => {
    // return `http://maxvision.eicp.net:52800/ows/fileManage/view.proxy2/${data}`
    return `/ens/download.proxy/${data}`
}
