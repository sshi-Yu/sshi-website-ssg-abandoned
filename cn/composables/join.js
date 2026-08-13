export const useJoin = () => {
    const infoCard = [{
            title: "A股主板上市企业",
            desc: "公司是一家从事人工智能、大数据、物联网等新一代信息技术研究，为用户提供更贴近实际需求和符合未来发展的智能产品及“AI+行业”解决方案。",
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmNSAE3z7AANpJ0dpcZ8904.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmNSAE3z7AANpJ0dpcZ8904.jpg"
        },
        {
            title: "年轻的工作团队",
            desc: "公司总部位于深圳，在深圳设有研发中心、产品中心，在武汉设有研发基地，全国各地设有分公司和办事处， 450+研发人员，平均年龄31岁。",
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmOSAHpojAAPUFRGBSPs123.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmOSAHpojAAPUFRGBSPs123.jpg"
        },
        {
            title: "深厚的技术积累",
            desc: "公司在人工智能图像智能分析技术方面拥有着深厚的技术积累，拥有软件研发、硬件研发、嵌入式研发、算法研究、结构工艺设计等各类核心人才。",
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmPKAG8jqAAOzm_MRgFM611.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmPKAG8jqAAOzm_MRgFM611.jpg"
        },
    ]

    const boon = {
        small: [{
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmvSAa4GFAACs5VvDp7A966.png",
                title: "六险一金",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmwGAXqWxAADhtdE2P1E034.png",
                title: "带薪年假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmxGAPyHBAADK5wfgEuE682.png",
                title: "病假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmymAbJbFAADCdHUDoRY935.png",
                title: "婚假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmzeAJZpDAADGsY7CXs4325.png",
                title: "产假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWm1yAUeXZAADDjlQ7tjk022.png",
                title: "陪产假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWm2iAS8KnAADTyeXjrqQ667.png",
                title: "哺乳假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghdaAZCkhAACwymkouY0160.png",
                title: "夫妻分居假",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghc-AcE4BAACuM2Y4ISA379.png",
                title: "员工公寓",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghciAPvjuAADNEnW4H44401.png",
                title: "文娱活动",
            },
        ],
        large: [{
            url: "https://0.rc.xiniu.com/g4/M00/37/C6/CgAG0mHuTEmAKflTAAA4RqLCG6U813.jpg",
            title: "购房专项基金",
        }, ]
    }


    const screeningCondition = {
        address: [{
                label: "全部",
                id: 0
            },
            {
                label: "全国",
                id: 1
            },
            {
                label: "深圳",
                id: 2
            },
            {
                label: "武汉",
                id: 3
            },
        ],
        category: [{
                label: "全部",
                id: 0
            },
            {
                label: "算法类",
                id: 1
            },
            {
                label: "软件类",
                id: 2
            },
            {
                label: "硬件类",
                id: 3
            },
            {
                label: "设计类",
                id: 4
            },
            {
                label: "综合类",
                id: 5
            },
            {
                label: "售后服务类",
                id: 6
            },
            {
                label: "生产类",
                id: 7
            },
        ],
        exp: [{
                label: "全部",
                id: 0
            },
            {
                label: "实习",
                id: 1
            },
            {
                label: "1年以上",
                id: 2
            },
            {
                label: "3年以上",
                id: 3
            },
            {
                label: "5年以上",
                id: 4
            },
        ],
        pubTime: [{
                label: "全部",
                id: 0
            },
            {
                label: "最新",
                id: 1,
                time: {
                    min: 0,
                    max: 604800000
                } // 7天内
            },
            {
                label: "一个月内",
                id: 2,
                time: {
                    min: 604800000,
                    max: 2592000000
                } // 30天内
            },
            {
                label: "半年以内",
                id: 3,
                time: {
                    min: 2592000000,
                    max: 15552000000
                } // 180天内
            },
            {
                label: "1年以内",
                id: 4,
                time: {
                    min: 15552000000,
                    max: 31536000000
                } // 365天内
            },
            {
                label: "1年以上",
                id: 5,
                time: {
                    min: 31536000000,
                    max: 86400000000
                } // 1000天内
            },
        ]
    }

    const jobs = [
        // {
        //     name: "高级算法工程师",
        //     createBy: "盛视科技",
        //     exp: 0,
        //     category: 0,
        //     education: "博士",
        //     address: 2,
        //     createTime: 1473000000000,
        //     specialty: "计算机科学与技术、软件工程等相关专业",
        //     desc: {
        //         station: [
        //             "研究如何利用机器学习/深度学习算法生成有效的海量数据样本；",
        //             "研究更高效的深度学习神经网络模型，以及模型压缩和移植效果的提升方法；",
        //             "参加国内、国际与深度学习视觉相关的竞赛，知名期刊论文投稿；"
        //         ],
        //         condition: [
        //             "计算机、数学、电子等相关专业，博士及以上学历；",
        //             "熟悉常用最新深度学习图像处理算法的原理并能进行创新性优化，熟练应用Tensorflow、Caffe、Torch等多种深度学习框架；",
        //             "有良好的逻辑思维能力，能够熟练阅读和编写英文论文；",
        //             "发表过相关方向高水平学术论文者，参加过相关国际竞赛并取得前列名次者优先。"
        //         ]
        //     }
        // },
        // {
        //     name: "软件技术经理",
        //     createBy: "盛视科技",
        //     exp: 4,
        //     category: 2,
        //     education: "本科",
        //     address: 2,
        //     createTime: 1673573000000,
        //     specialty: "计算机科学与技术、软件工程等相关专业",
        //     desc: {
        //         station: [
        //             "软件开发：负责技术院软件的产品设计与推进软件产品开发。持续完善研发规范，参与制定技术标准并执行，提升研发质量；",
        //             "团队管理：负责部门研发团队的建设和管理工作，包括技术选型、技术培训、开发流程、代码规范、梯队建设等相关工作，打造团结、积极、规范、富有创造性的团队；",
        //             "技术专家：负责核心技术问题的攻关、系统优化、团队成员的技术成长与解决团队开发过程中的难题。参与产品规划，并从软件角度思考功能亮点，提升产品竞争力。",
        //             "知识分享：时刻关注计算机软件领域前沿框架、语言、工具等开发技术，把握技术方向，不断学习并加以验证、总结与分享；",
        //             "团队协作：认真落实公司上级领导交办的其他工作。"
        //         ],
        //         condition: [
        //             "5年以上工作经验，计算机软件相关专业，全日制本科及以上学历；",
        //             "熟练掌握各种系统框架工作原理与搭建，作为核心开发人员，承担过不少3个大型互联网软件产品的开发；",
        //             "熟练掌握多种开发语言，如JAVA、C++等。精通Spring Cloud、分布式储存、微服务架构、UI前端等相关技术栈。熟练掌握多种操作系统的平台及开发技术差异，熟悉web、小程序、APP等多种类型的软件开发；",
        //             "熟练掌握Docker、K8S、Git、SVN、Eclipse、Visual Studio Code、数据库(Oracle、MySQL、MS Server)等软件开发相关工具；",
        //             "熟练掌握软件开发流程，有较强的文档、沟通能力；",
        //             "对云计算、人工智能、物联网、数据可视化等相关技术有较多的了解，并有兴趣继续深入；",
        //             "持有高级架构师或相关高级证书者优先考虑。"
        //         ]
        //     }
        // },
        // {
        //     name: "高级硬件工程师",
        //     createBy: "盛视科技",
        //     exp: 2,
        //     category: 3,
        //     education: "本科",
        //     address: 2,
        //     createTime: 1673573000000,
        //     specialty: "计算机科学与技术、软件工程等相关专业",
        //     desc: {
        //         station: [
        //             "负责项目技术方案的设计，分析产品需求，并对硬件方面开发可行性/难易度进行评估；",
        //             "按照项目开发需求设计硬件总体框架、子系统/模块、接口电路方案设计及原理图设计；",
        //             "负责硬件方案评估，器件选型，硬件成本控制；参与硬件前沿技术预研，论证技术可行性，输出相关技术文档；",
        //             "负责新项目系统联调、测试、试产等验证过程，解决验证过程硬件相关问题；",
        //             "负责安排指导硬件工程师的设计开发工作任务。"
        //         ],
        //         condition: [
        //             "计算机、自动化、通信、电子等相关专业，本科及以上学历；",
        //             "3-5年以上硬件产品开发经验；熟悉专业软件绘制原理图技巧；",
        //             "具有方案集成设计、硬件电路设计能力，以及电子电路分析能力；",
        //             "有主导大中型集成产品终端/自动化设备项目的开发设计调试经验；",
        //             "具备较强的技术文档的规划、编写、评审、维护工作经验；",
        //             "工作严谨细心，责任心强，学习能力强;",
        //             "具有良好的沟通与协调能力，良好的团队合作意识，较强的责任感及进取精神;",
        //             "善于归纳整理硬件开发设计经验，乐于分享；",
        //             "具有安防集成行业工作经验。"
        //         ]
        //     }
        // },
    ]

    return {
        infoCard,
        boon,
        screeningCondition,
        jobs
    }
}