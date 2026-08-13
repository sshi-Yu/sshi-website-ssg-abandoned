/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-11 10:12:51
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-16 14:02:30
 * @FilePath: \ssr-maxvision.com\composables\solution.js
 */


// 获取行业方案详情
export const getSolutionDetailData = (data) => {
    return http.post({
        url: "/scenario/getScenarioData/" + data.id,
    });
}


// 获取行业方案列表页
export const getSolutionListByPage = (data) => {
    return http.post({
        url: "/scenario/getPageScenarios",
        body: data
    })
}