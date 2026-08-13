
export default defineEventHandler(async (event) => {
    return await $fetch(event.context.baseURL + "/menu/getScenarioTreeMenu", {
        method: getMethod(event).toUpperCase()
    })
})