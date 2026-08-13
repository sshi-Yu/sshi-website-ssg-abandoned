export default defineEventHandler(async (event) => {
    const {
        ids,
        pageNo,
        pageSize
    } = getQuery(event);
    const tmpArr = [];
    for (const id of ids) {
        const res = await $fetch(event.context.baseURL + `/news/getPageNews/${id}/${pageNo}/${pageSize}`, {
            method: getMethod(event).toUpperCase()
        })
        tmpArr.push({
            type: id,
            data: res
        })
    }
    return tmpArr;
})