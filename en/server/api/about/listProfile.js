
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/about/listProfile", {
        params: getQuery(event),
        method: getMethod(event).toUpperCase()
    })
})