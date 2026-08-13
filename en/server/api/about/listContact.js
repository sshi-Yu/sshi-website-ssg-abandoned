
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/about/listContact", {
        params: getQuery(event),
        method: getMethod(event).toUpperCase()
    })
})