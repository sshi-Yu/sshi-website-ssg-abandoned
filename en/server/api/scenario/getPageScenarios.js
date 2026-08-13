export default defineEventHandler(async (event) => {
    const {
        proIds,
        pageNo,
        pageSize
    } = await readBody(event);
    const tmpArr = [];
    for (const id of proIds) {
        const res = await $fetch(event.context.baseURL + `/scenario/getPageScenarios/${id}/${pageNo}/${pageSize}`, {
            method: "GET"
        })
        tmpArr.push({
            id,
            data: res
        })
    }
    return tmpArr;
})