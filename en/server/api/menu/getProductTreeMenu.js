
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/menu/getProductTreeMenu", {
        method: getMethod(event).toUpperCase()
    })
})