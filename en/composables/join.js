export const useJoin = () => {
    const infoCard = [{
            title: "A-share SZSE-listed Enterprise",
            desc: `The Company is engaged in artificial intelligence, big data, Internet of Things and other new-generation information technology research, to cater for users' actual needs and meet the future development of intelligent products and "AI + industry" solutions.`,
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmNSAE3z7AANpJ0dpcZ8904.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmNSAE3z7AANpJ0dpcZ8904.jpg"
        },
        {
            title: "Young Team",
            desc: "The Company is based in Shenzhen, with R&D centers and product centers in Shenzhen, R&D bases in Wuhan, branches and offices across the country, and 450+ R&D personnel, with an average age of 31.",
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmOSAHpojAAPUFRGBSPs123.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmOSAHpojAAPUFRGBSPs123.jpg"
        },
        {
            title: "Rich Expertise in Technology",
            desc: "The Company boasts a rich technical expertise in artificial intelligence and intelligent image analysis, and a team of professionals specialized in software development, hardware development, embedded development, algorithm research, structure process design, etc.",
            url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmPKAG8jqAAOzm_MRgFM611.jpg",
            m_url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmPKAG8jqAAOzm_MRgFM611.jpg"
        },
    ]

    const boon = {
        small: [{
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmvSAa4GFAACs5VvDp7A966.png",
                title: "Six insurances and one housing fund",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmwGAXqWxAADhtdE2P1E034.png",
                title: "Paid annual leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmxGAPyHBAADK5wfgEuE682.png",
                title: "Sick leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmymAbJbFAADCdHUDoRY935.png",
                title: "Marriage leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWmzeAJZpDAADGsY7CXs4325.png",
                title: "Maternity leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWm1yAUeXZAADDjlQ7tjk022.png",
                title: "Paternity Leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3C/32/CgAG0mIWm2iAS8KnAADTyeXjrqQ667.png",
                title: "Lactation leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghdaAZCkhAACwymkouY0160.png",
                title: "Separation leave",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghc-AcE4BAACuM2Y4ISA379.png",
                title: "Staff apartment",
            },
            {
                url: "https://0.rc.xiniu.com/g4/M00/3E/04/CgAG0mIghciAPvjuAADNEnW4H44401.png",
                title: "Recreational activities",
            },
        ],
        large: [{
            url: "https://0.rc.xiniu.com/g4/M00/37/C6/CgAG0mHuTEmAKflTAAA4RqLCG6U813.jpg",
            title: "Special fund for house purchase",
        }, ]
    }



    const screeningCondition = {
        address: [{
                label: "whole",
                id: 0
            },
            {
                label: "Country-wide",
                id: 1
            },
            {
                label: "Shenzhen",
                id: 2
            },
            {
                label: "Wuhan",
                id: 3
            },
        ],
        category: [{
                label: "whole",
                id: 0
            },
            {
                label: "Algorithm",
                id: 1
            },
            {
                label: "Software ",
                id: 2
            },
            {
                label: "Hardware",
                id: 3
            },
            {
                label: "Design",
                id: 4
            },
            {
                label: "General",
                id: 5
            },
            {
                label: "After-sales Service",
                id: 6
            },
            {
                label: "Production",
                id: 7
            },
        ],
        exp: [{
                label: "whole",
                id: 0
            },
            {
                label: "Internship",
                id: 1
            },
            {
                label: "Over 1 year",
                id: 2
            },
            {
                label: "Over 3 years",
                id: 3
            },
            {
                label: "Over 5 years",
                id: 4
            },
        ],
        pubTime: [{
                label: "whole",
                id: 0
            },
            {
                label: "Latest ",
                id: 1,
                time: {
                    min: 0,
                    max: 604800000
                } // 7天内
            },
            {
                label: "Within a month",
                id: 2,
                time: {
                    min: 604800000,
                    max: 2592000000
                } // 30天内
            },
            {
                label: " Within half a year",
                id: 3,
                time: {
                    min: 2592000000,
                    max: 15552000000
                } // 180天内
            },
            {
                label: " Within 1 year",
                id: 4,
                time: {
                    min: 15552000000,
                    max: 31536000000
                } // 365天内
            },
            {
                label: "Over 1 year",
                id: 5,
                time: {
                    min: 31536000000,
                    max: 86400000000
                } // 1000天内
            },
        ]
    }

    const jobs = [{
            name: "Senior algorithm engineer",
            createBy: "Maxvision",
            exp: 0,
            category: 0,
            education: "PhD",
            address: 2,
            createTime: 1473000000000,
            specialty: "Majored in Computer Science and Technology, Software Engineering, etc.",
            desc: {
                station: [
                    "To study how to generate effective massive data samples using machine learning/deep learning algorithms;",
                    "To study more efficient deep learning neural network models, as well as improvement methods for model compression and transplant effect;",
                    "To participate in domestic and international competitions related to deep learning and vision, and submit academic papers in well-known journals."
                ],
                condition: [
                    "Doctoral degree or above in computer, mathematics, electronics and other related specialties;",
                    "Proficient in the principles of the latest deep learning image processing algorithms commonly used and able to carry out innovative optimization, and skilled in applying various deep learning frameworks such as Tensorflow, Caffe, and Torch;",
                    "Good logical thinking ability and able to read and write English papers proficiently;",
                    "Candidate who have published high-level academic papers in relevant fields and participated in relevant international competitions and obtained the top places are preferred."
                ]
            }
        },
        {
            name: "Senior hardware engineer",
            createBy: "Maxvision",
            exp: 4,
            category: 2,
            education: "Bachelor degree",
            address: 2,
            createTime: 1673573000000,
            specialty: "Majored in Computer Science and Technology, Software Engineering, etc.",
            desc: {
                station: [
                    "To be responsible for the design of project technical solutions, analyze product needs, and evaluate the feasibility/difficulty of development in terms of hardware;",
                    "To design the overall framework of hardware, subsystems/modules, interface circuit scheme design and schematic design according to the project development needs;",
                    "To be responsible for the evaluation of hardware scheme, device selection and hardware cost control; participate in the preliminary study of cutting-edge hardware technology, demonstrate the technical feasibility and output the relevant technical documents;",
                    "To be responsible for the verification process of system joint debugging, testing and trial production of new projects, and solve the hardware-related problems in the verification process;",
                    "To arrange and guide the design and development tasks of hardware engineers."
                ],
                condition: [
                    "Bachelor degree or above in computer, automation, communication, electronics and other related specialties;",
                    "3-5 years of experience in hardware product development; skilled in schematic design with professional software;",
                    "Having competence in program integration design, hardware circuit design, and electronic circuit analysis;++等。精通Spring Cloud、分布式储存、微服务架构、UI前端等相关技术栈。熟练掌握多种操作系统的平台及开发技术差异，熟悉web、小程序、APP等多种类型的软件开发；",
                    "Having experience in leading the development, design and commissioning of large and medium-sized integrated product terminal/automation equipment projects; Studio Code、数据库(Oracle、MySQL、MS Server)等软件开发相关工具；",
                    "Having experience in the planning, preparation, review and maintenance of technical documents;",
                    "Being a quick learner who is rigorous and careful at work and has a strong sense of responsibility;",
                    "Being skilled in communication and coordination, with teamwork spirit, sense of responsibilities, and enterprising spirit;",
                    "Being good at summarizing and sorting out the experience in hardware development and design, and being willing to share experience;",
                    "Having work experience in the security integration industry."
                ]
            }
        }
    ]

    return {
        infoCard,
        boon,
        screeningCondition,
        jobs
    }
}