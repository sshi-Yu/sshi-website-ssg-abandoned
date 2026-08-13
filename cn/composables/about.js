

// 获取公司简介
export const fetchSummary = (data) => {
    return http.get({
        url: "/about/listProfile",
        query: data
    })
}
// 获取公司荣誉
export const fetchHonor = (data) => {
    return http.get({
        url: "/about/listHonor",
        query: data
    })
}
// 获取公司历史
export const fetchHistory = (data) => {
    return http.get({
        url: "/about/listHistory",
        query: data
    })
}
// 获取公司文化
export const fetchCulture = (data) => {
    return http.get({
        url: "/about/listCulture",
        query: data
    })
}
// 获取公司联系方式
export const fetchContact = (data) => {
    return http.get({
        url: "/about/listContact",
        params: data
    })
}