
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/about/listHonor", {
        params: getQuery(event),
        method: getMethod(event).toUpperCase()
    })
})