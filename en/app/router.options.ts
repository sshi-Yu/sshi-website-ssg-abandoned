
export default {
    routes: (r) => {
        return r.map(i => {
            // 单域名部署多服务时使用
            if (!i.path.includes("ens")) {
                i.path = `/ens${i.path}`
            }
            return i
        })
    }
}