  

// 获取行业方案详情
export const getSolutionDetailData = (data) => {
    return http.post({
        url: "/scenario/getScenarioData",
        body: {
            ids: data
        }
    });
}


// 获取行业方案列表页
export const getSolutionListByPage = (data) => {
    return http.post({
        url: "/scenario/getPageScenarios",
        body: data
    })
}