export default defineEventHandler(async (event) => {
    const {
        ids
    } = await readBody(event);
    const tmpArr = [];
    for await (const id of ids) {
        const res = await $fetch(event.context.baseURL + "/scenario/getScenarioData/" + id, {
            method: getMethod(event).toUpperCase()
        })
        tmpArr.push(res);
    }
    return tmpArr;
})