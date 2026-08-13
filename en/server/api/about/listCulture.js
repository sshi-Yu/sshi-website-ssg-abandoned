
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/about/listCulture", {
        params: getQuery(event),
        method: getMethod(event).toUpperCase()
    })
})