export default defineEventHandler(async e => {
    const options = {};
    options.method = getMethod(e).toUpperCase();
    if (options.method !== "GET") {
        options.body = await readBody(e);
    }
    options.baseURL = e.context.baseURL;
    options.params = getQuery(e);
    const res = await $fetch(e.context.baseURL + "/homeManage/getHomePageData", options);
    return res;
})