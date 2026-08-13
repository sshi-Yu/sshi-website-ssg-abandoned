let times = 0;
export default defineEventHandler(async (event) => {
    const {
        app
    } = useRuntimeConfig();
    // console.log("------------------------------------------>");
    // console.log(event);
    // console.log(times++);
    // console.log("<-------------------------------------------");
    event.context.baseURL = app["BASE_URL"];
})