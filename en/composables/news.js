

// 获取新闻分页列表
export const getNewsListByPage = (data) => {
    return http.get({
        url: "/news/getPageNews/",
        query: data
    })
} 

// 获取新闻详情
export const getNewsDetailById = (data) => {
    return http.get({
        url: "/news/getNewsData/",
        query: data
    });
}