export const useInvestor = () => {
    const tabs = [{
            tabName: "股票信息",
            targetEle: "stock",
            isFrame: true,
            link: "http://www.szse.cn/certificate/individual/index.html?code=002990"
        },
        {
            tabName: "公司公告",
            targetEle: "notice",
            isFrame: true,
            link: "http://www.szse.cn/disclosure/listed/notice/index.html?name=%E7%9B%9B%E8%A7%86%E7%A7%91%E6%8A%80&stock=002990&r=1592545113060"
        },
        {
            tabName: "投资者保护",
            targetEle: "investorProtect",
            isFrame: true,
            link: "https://www.investor.org.cn/"
        },
        {
            tabName: "投资者联系方式",
            targetEle: "contact"
        },
    ]

    return {
        tabs
    }
}