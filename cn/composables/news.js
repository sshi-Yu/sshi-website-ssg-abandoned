/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:12:51
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-16 18:24:59
 * @FilePath: \ssr-maxvision.com\composables\news.js
 */


// 获取新闻分页列表
export const getNewsListByPage = (data) => {
    return http.get({
        url: `/news/getPageNews/${data.id}/${data.pageNo}/${data.pageSize}`,
    })
} 

// 获取新闻详情
export const getNewsDetailById = (data) => {
    return http.get({
        url: `/news/getNewsData/${data.id}`,
    });
}