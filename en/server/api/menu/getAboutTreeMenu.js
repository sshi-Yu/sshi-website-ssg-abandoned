
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/menu/getAboutTreeMenu", {
        method: getMethod(event).toUpperCase()
    })
})