export const useInvestor = () => {
    const tabs = [{
            tabName: "Stock Information",
            targetEle: "stock",
            isFrame: true,
            link: "http://www.szse.cn/certificate/individual/index.html?code=002990"
        },
        {
            tabName: "Company Announcement",
            targetEle: "notice",
            isFrame: true,
            link: "http://www.szse.cn/disclosure/listed/notice/index.html?name=%E7%9B%9B%E8%A7%86%E7%A7%91%E6%8A%80&stock=002990&r=1592545113060"
        },
        {
            tabName: "Investor Protection",
            targetEle: "investorProtect",
            isFrame: true,
            link: "https://www.investor.org.cn/"
        },
        {
            tabName: "Contact Information",
            targetEle: "contact"
        },
    ]

    return {
        tabs
    }
}