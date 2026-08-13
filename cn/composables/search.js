

// 全局搜索
export const globalSearchKeyword = (data) => {
    return http.get({
        url: "/search/getFullTextMatch",
        query: data
    });
}