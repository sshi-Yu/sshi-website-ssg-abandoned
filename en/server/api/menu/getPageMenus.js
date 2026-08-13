export default defineEventHandler(async (event) => {
    const data = getQuery(event);
    return await $fetch(
        event.context.baseURL + "/menu/getPageMenus/" + data.menuId + "/" + data.pageNo + "/" + data.pageSize, {
            method: getMethod(event).toUpperCase()
        }
    )
})