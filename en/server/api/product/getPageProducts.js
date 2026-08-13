export default defineEventHandler(async (event) => {
    const data = getQuery(event);
    return await $fetch(
        event.context.baseURL + "/product/getPageProducts/" + data.proId + "/" + data.pageNo + "/" + data.pageSize,
        {
            method: getMethod(event).toUpperCase(),
        }
    )
}) 