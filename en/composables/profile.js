import image1 from "../assets/img/CgAG0mIZ9CyAM3f5AAA2u57sqbA998.jpg"
import image2 from "../assets/img/CgAG0mIZ9G-AF22gAAAu7wtI47g275.jpg"
import image3 from "../assets/img/CgAG0mIZ9IKACtaNAAAtLYjLlCE025.jpg"
import image4 from "../assets/img/CgAG0mJEAmaAFK9mAAAt0iuHf9c968.jpg"
export const useProfile = () => {
    const culture = [{
            url: image1,
            title: "Management philosophies",
            msg: [
                "Make our current customers free from worries, our future customers feel relieved and our long-time customers feel at ease.",
            ]
        },
        {
            url: image2,
            title: "Management tenet",
            msg: [
                "Be a responsible company with good faith, share innovative smart products around the world.",
            ]
        },
        {
            url: image3,
            title: "Vision",
            msg: [
                "Grow into a world-class information system server and smart product supplier"
            ]
        },
        {
            url: image4,
            title: "Spirits",
            msg: [
                "Sincerity, excellent, truth seeking, innovation",
                "We respect and trust all our staff and encourage them to treat customers responsibly. We attach importance to technical innovation and accumulation and advocate converting new technologies into products and services according to customer demands to help customers achieve the best benefits with limited resources."
            ]
        }
    ]

    const tabs = [{
            tabName: "Company Profile",
            targetEleId: "intro"
        },
        {
            tabName: "Company honor",
            targetEleId: "honor"
        },
        {
            tabName: "Company culture",
            targetEleId: "culture"
        },
        {
            tabName: "Company history",
            targetEleId: "history"
        },
        {
            tabName: "Contact us",
            targetEleId: "contact"
        },
    ];
    const history = [{
            year: "1997",
            title: "Maxvision was founded",
            desc: "●In 1997,Maxvision was founded.",
            url: new URL("../../assets/img/CgAG0mITMIyAYwJnAAG1_njJ4p4807.jpg",
                import.meta.url)
        },
        {
            year: "1999",
            title: "The first fast clearance system for vehicles",
            desc: "●In 1999, Launched the first fast clearance system for vehicles in China.",
            url: new URL("../../assets/img/CgAG0mITMJSAEqL-AAEhr-uPw2E588.jpg",
                import.meta.url)
        },
        {
            year: "2002",
            title: "Renamed as Shenzhen Maxvision Technology Co., Ltd",
            desc: "●In 2002, Renamed as Shenzhen Maxvision Technology Co., Ltd.",
            url: new URL("../../assets/img/CgAG0mITMJuAeLIBAACx2o7QmsQ723.jpg",
                import.meta.url)
        },
        {
            year: "2004",
            title: "The first one-stopclearance system",
            desc: "●In 2004, launchedthe first one-stopclearance system for vehicles in China.",
            url: new URL("../../assets/img/CgAG0mITMKSAeYgqAAFMeSk7Snk519.jpg",
                import.meta.url)
        },
        {
            year: "2005",
            title: "Launched the first passenger e-channel in China",
            desc: "●In 2005, launched the first passenger e-channel in China and opened a new era of national port passenger self-service customs clearance.",
            url: new URL("../../assets/img/CgAG0mITMKuAC0DHAAFlro3KjHA631.jpg",
                import.meta.url)
        },
        {
            year: "2008",
            title: "Supplied productsfor the Beijing Olympic Games",
            desc: "●In 2008, Supplied productsfor the Beijing Olympic Games, laying a foundation for brand promotion nationwide.",
            url: new URL("../../assets/img/CgAG0mITMLaAc6kFAAHXcsUs2mQ054.jpg",
                import.meta.url)
        },
        {
            year: "2010",
            title: "Initiated the “Smart Port” concept in China",
            desc: "●In 2010, Initiated the “Smart Port” concept in China.",
            url: new URL("../../assets/img/CgAG0mITMMCAYznqAADT_tdmr6A292.jpg",
                import.meta.url)
        },
        {
            year: "2012",
            title: "Established a manufacturing base",
            desc: "●In 2012, Established a manufacturing base and comprehensively improve product quality.",
            url: new URL("../../assets/img/CgAG0mITMMiALLT2AAD7aArwmAE892.jpg",
                import.meta.url)
        },
        {
            year: "2013",
            title: "Established Wuhan R&D Center",
            desc: "●In 2013, Wuhan R&D Center was established, and Intelligent Transportation Products Department and AI Algorithm Department were set up.",
            url: new URL("../../assets/img/CgAG0mITMM-ASIWPAAET8wL17tE003.jpg",
                import.meta.url)
        },
        {
            year: "2016",
            title: "Completed stock reform",
            desc: "●In 2016, Maxvision Technology Corp. was established after the share reform was completed the same year.",
            url: new URL("../../assets/img/CgAG0mITMNiAVXacAADbRCiUJ2E119.jpg",
                import.meta.url)
        },
        {
            year: "2018",
            title: "Provided the one-stop clearance solution",
            desc: "●In 2018, Provided the one-stop clearance solution of collaborative inspection for the Hong Kong-Zhuhai-Macau Bridge project.",
            url: new URL("../../assets/img/CgAG0mITMOGANhfAAADgIR4U9Eo693.jpg",
                import.meta.url)
        },
        {
            year: "2019",
            title: "Signed a strategic cooperation agreement",
            desc: "●In 2019, Recognized by Guangdong Provincial Department of Science and Technology as Guangdong Center for Smart Port Engineering and Technology Research ●Maxvision Technology’s new-generation products debuted in Daxing Airport ●Maxvision signed strategic cooperation agreements with Huawei to strengthen branding and promote national brands ●Selected as one of Shenzhen top 500 enterprises and Shenzhen backbone private enterprise ●Selected as one of Shenzhen top 100 enterprises in software business income.",
            url: new URL("../../assets/img/bca3cdc03bb9490c8222b72387623d94§20220218160225534∮1.png",
                import.meta.url)
        },
        {
            year: "2020",
            title: "Listed on the Shenzhen Stock Exchange.",
            desc: "●In 2020, Listed on the Shenzhen Stock Exchange ●Established a new technology research institute, and started to engage in AI for new business development ●Rankedsecond domestically and the fourth internationally in DCASE 2020, a world-class acoustic AI competition ●Won the second prize of Shenzhen Science and Technology Progress Award ●Maxvision’s epidemic control products were used in customs to help prevent the spread of the coronavirus from overseas, ensuring all China localities to get rid of imported risks with Maxvision technology.",
            url: new URL("../../assets/img/CgAG0mITMQCAFyW2AAFr33D0SUk479.jpg",
                import.meta.url)
        },
        {
            year: "2021",
            title: "A big step for the diversified development",
            desc: "●In 2021, Recognized as “Shenzhen FamousBrand ” ●Established the overseas business department to extend business to foreign markets ●Won the second prize of Scientific and Technological Progress Award of Guangdong Province ●The Institute of New Technology released the open AI platform, a big step for the diversified development of Maxvision’s AI technology ●Recognized as Shenzhen Center for Port Image Smart Analysis Engineering and Technology Research.",
            url: new URL("../../assets/img/CgAG0mITMY6ARE9CAADAhyVwK8g948.jpg",
                import.meta.url)
        },
        {
            year: "2022",
            title: "Pep Talk Before Overseas Business Department Leave",
            desc: "●Nominated as One of the Demonstration Enterprises of National Single Champion in Manufacturing Industry ●Ranked Among the Best in the World’s Most Prestigious Test for Our Face Recognition Algorithm ●Won the Golden Prize of 2022 Ascend AI Innovation Competition in Shenzhen Regional Contest ●Named in the Top 500 Innovative Listed Enterprises for 2022 in China ●Entitled Innovative Practice Base for Postdoctoral Programs ●Pep Talk Before Overseas Business Department Leave for Expand Market ●Maxvision Mansion, Wuhan, was roofed ●Participated in the Construction of Hainan Free Trade Port ●One Year Anniversary for the Opening of Mohan Railway Landport; Launched the New Generation of Mohan Smart Highway Port Version 2.0.",
            url: new URL("https://0.rc.xiniu.com/g4/M00/75/02/CgAG0mPHT9WAQrBWAAC9ny8vR9I291.jpg",
                import.meta.url)
        },
    ];

    const contact = [{
            type: "Tel",
            msg: "+86 0755-83849888",
            icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIludmAEi0pAAAJPcvAM8w489.jpg"
        },
        {
            type: "Service Hotline",
            msg: "+86 4001-800-969",
            icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIluvyAIe6CAAAKFPi2p1Y271.jpg"
        },
        {
            type: "Fax",
            msg: "+86 0755-83849210",
            icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIluymAS935AAAFDtH-CG8399.jpg"
        },
        {
            type: "E-mail",
            msg: "maxvision@maxvision.com.cn",
            icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIlu0eAVd-gAAAF6pdGZIU361.jpg"
        },
    ]

    const address = [{
            title: "HQ Add",
            addressDet: "42F, 43F and 45F, Block A, Xinhao e Du, Caitian Road No.7018, Futian District, Shenzhen，Guangdong, China",
            mail: "518000",
            phone: "+86 0755-83849888",
            iframeLink: `${new URL("../maps/HQ.htm", import.meta.url)}?center=114.07414340383647,22.57044023439205#zoom=18#width=100%#height=340#markers=114.07488001435448,22.57046526345887#markerStyles=l,A#markerArr=%5B%7B%22index%22:%225c09beb5-49dc-4cf3-a4f9-0deffd166f32%22,%22name%22:%22HQ%22,%22address%22:%2242nd, 43rd, 45th Floor, Building A, Xinhao Edu, No. 7018 Caitian Road, Futian District, Shenzhen%22,%22point%22:%22114.07488001435448,22.57046526345887%22,%22tel%22:%220755-83849888%22%7D%5D`
        },
        {
            title: "Wuhan R&D Center",
            addressDet: "Huagong Technology Industry Building, No. 876, Luoyu Road, Hongshan District, Wuhan, China",
            mail: "430070",
            phone: "+86 027-87288298",
            iframeLink: `${new URL("../maps/R.htm", import.meta.url)}?center=114.41727101577911,30.51287924974775#zoom=17#width=100%#height=430#markers=114.41721262592137,30.51327254039856#markerStyles=l,A#markerArr=%5B%7B%22index%22:%2232c26029-ce5c-4ff1-b37e-f37bc7d46fe9%22,%22name%22:%22%57%75%68%61%6E%20%52%65%73%65%61%72%63%68%20%61%6E%64%20%44%65%76%65%6C%6F%70%6D%65%6E%74%20%43%65%6E%74%65%72%22,%22address%22:%22Huagong Technology Industrial Building, 876 Luoyu Road, Hongshan District%22,%22point%22:%22114.41721262592137,30.51327254039856%22,%22tel%22:%22027-87288298%22%7D%5D`
        },
        {
            title: "Product Center",
            addressDet: "No. 4 Factory House, No. 2 Anyue Road, Chashan Town, Dongguan City",
            mail: "523380",
            phone: "",
            iframeLink: `${new URL("../maps/P.htm", import.meta.url)}?center=113.893065,23.092052#zoom=18#width=100%#height=430#markers=113.893065,23.092052#markerStyles=l,A#markerArr=%5B%7B%22index%22:%2298914ed8-f9fb-4175-8074-e54fba387798%22,%22name%22:%22%50%72%6F%64%75%63%74%20%43%65%6E%74%65%72%22,%22address%22:%22%4E%6F%2E%20%34%20%46%61%63%74%6F%72%79%20%48%6F%75%73%65%2C%20%4E%6F%2E%20%32%20%41%6E%79%75%65%20%52%6F%61%64%2C%20%43%68%61%73%68%61%6E%20%54%6F%77%6E%2C%20%44%6F%6E%67%67%75%61%6E%20%43%69%74%79%22,%22point%22:%22113.893065,23.092052%22,%22tel%22:%220755-23766840%22%7D%5D`
        },
    ]
    return {
        culture,
        tabs,
        history,
        contact,
        address

    }
}