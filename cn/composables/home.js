/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:12:51
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-17 17:21:16
 * @FilePath: \ssr-maxvision.com\composables\home.js
 */
import http from "../utils/http"

// 获取首页信息
export const getHomepageData = (data) => {
    return http.get({
        url: "/homeManage/getHomePageData",
        query: data
    })

}

// 获取图片
export const getImage = (data) => {
    // return `http://it.maxvisioncloud.com:52800/ows/fileManage/view.proxy/${data}`
    // return "/view.proxy/" + data
    return `https://www.maxvision.com.cn/view.proxy/${data}`
}

// 下载
export const download = (data) => {
    // return `http://it.maxvisioncloud.com:52800/ows/fileManage/view.proxy2/${data}`
    // return "/download.proxy/" + data
    return `https://www.maxvision.com.cn/download.proxy/${data}`
}
