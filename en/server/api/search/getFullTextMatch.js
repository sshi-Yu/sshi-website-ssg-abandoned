export default defineEventHandler(async (event) => {
    const {
        keyword,
        pageNo,
        pageSize
    } = getQuery(event);
    return await $fetch(event.context.baseURL + `/homeManage/getFullTextMatch/${keyword}/${pageNo}/${pageSize}`, {
        method: getMethod(event).toUpperCase()
    })
})