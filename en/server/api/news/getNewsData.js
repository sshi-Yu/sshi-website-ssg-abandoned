export default defineEventHandler(async (event) => {
    const {
        ids
    } = getQuery(event);
    const tmpArr = [];
    for await (const id of ids) {
        console.log(id);
        const res = await $fetch(event.context.baseURL + `/news/getNewsData/${id}`, {
            method: getMethod(event).toUpperCase()
        })
        console.log(res);
        tmpArr.push(res);
    }
    return tmpArr;
})