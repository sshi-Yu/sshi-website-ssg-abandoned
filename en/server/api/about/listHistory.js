
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/about/listHistory", {
        params: getQuery(event),
        method: getMethod(event).toUpperCase()
    })
})