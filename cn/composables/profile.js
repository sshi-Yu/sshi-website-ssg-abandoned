import image1 from "../assets/img/CgAG0mIZ9CyAM3f5AAA2u57sqbA998.jpg";
import image2 from "../assets/img/CgAG0mIZ9G-AF22gAAAu7wtI47g275.jpg";
import image3 from "../assets/img/CgAG0mIZ9IKACtaNAAAtLYjLlCE025.jpg";
import image4 from "../assets/img/CgAG0mJEAmaAFK9mAAAt0iuHf9c968.jpg";
export const useProfile = () => {
  const culture = [
    {
      url: image1,
      title: "企业理念",
      msg: ["让现在的客户 省心", "让未来的客户 放心", "让长期的客户 安心"],
    },
    {
      url: image2,
      title: "经营宗旨",
      msg: ["诚信立企 做一家负责任的公司", "创新载业 让世界分享盛视智慧"],
    },
    {
      url: image3,
      title: "企业愿景",
      msg: ["做世界一流的人工智能、机器人及其应用方案提供商"],
    },
    {
      url: image4,
      title: "企业精神",
      msg: [
        "真诚、卓越、求实、创新",
        "我们尊重和信任每一位员工，我们鼓励员工以负责任的态度对待客户。我们注重技术的创新和积累，提倡在满足客户需求的基础上，实现新技术向产品和服务的转化，帮助客户以有限的资源实现最大的效益",
      ],
    },
  ];

  const tabs = [
    {
      tabName: "公司简介",
      targetEleId: "intro",
    },
    {
      tabName: "公司荣誉",
      targetEleId: "honor",
    },
    {
      tabName: "企业文化",
      targetEleId: "culture",
    },
    {
      tabName: "公司历程",
      targetEleId: "history",
    },
    {
      tabName: "联系我们",
      targetEleId: "contact",
    },
  ];
  const history = [
    {
      year: "1997",
      title: "深圳市盛视实业有限公司成立",
      desc: "1997年，深圳市盛视实业有限公司成立",
      url: new URL(
        "../../assets/img/CgAG0mITMIyAYwJnAAG1_njJ4p4807.jpg",
        import.meta.url
      ),
    },
    {
      year: "1999",
      title: "首创研发深圳边检车辆快捷通系统",
      desc: "1999年，首创研发深圳边检车辆快捷通系统",
      url: new URL(
        "../../assets/img/CgAG0mITMJSAEqL-AAEhr-uPw2E588.jpg",
        import.meta.url
      ),
    },
    {
      year: "2002",
      title: "更名为深圳市盛视科技有限公司",
      desc: "2002年，更名为深圳市盛视科技有限公司",
      url: new URL(
        "../../assets/img/CgAG0mITMJuAeLIBAACx2o7QmsQ723.jpg",
        import.meta.url
      ),
    },
    {
      year: "2004",
      title: "首创研发车辆一站式验放系统",
      desc: "2004年，首创研发车辆一站式验放系统",
      url: new URL(
        "../../assets/img/CgAG0mITMKSAeYgqAAFMeSk7Snk519.jpg",
        import.meta.url
      ),
    },
    {
      year: "2005",
      title: "开启全国口岸旅客自助通关的新时代",
      desc: "2005年，首创旅客自助通道，开启了全国口岸旅客自助通关的新时代",
      url: new URL(
        "../../assets/img/CgAG0mITMKuAC0DHAAFlro3KjHA631.jpg",
        import.meta.url
      ),
    },
    {
      year: "2008",
      title: "助力北京奥运会",
      desc: "2008年，助力北京奥运会，盛视产品走向全国",
      url: new URL(
        "../../assets/img/CgAG0mITMLaAc6kFAAHXcsUs2mQ054.jpg",
        import.meta.url
      ),
    },
    {
      year: "2010",
      title: "提出建设“智慧口岸”理念",
      desc: "2010年，率先提出建设“智慧口岸”理念",
      url: new URL(
        "../../assets/img/CgAG0mITMMCAYznqAADT_tdmr6A292.jpg",
        import.meta.url
      ),
    },
    {
      year: "2012",
      title: "设立生产制造基地",
      desc: "2012年，设立生产制造基地，全面提升产品质量",
      url: new URL(
        "../../assets/img/CgAG0mITMMiALLT2AAD7aArwmAE892.jpg",
        import.meta.url
      ),
    },
    {
      year: "2013",
      title: "武汉研发中心，智能交通产品部、人工智能算法部成立",
      desc: "2013年，设立武汉研发中心，智能交通产品部、人工智能算法部成立",
      url: new URL(
        "../../assets/img/CgAG0mITMM-ASIWPAAET8wL17tE003.jpg",
        import.meta.url
      ),
    },
    {
      year: "2016",
      title: "股改完成",
      desc: "2016年，股改完成，盛视科技股份有限公司成立",
      url: new URL(
        "../../assets/img/CgAG0mITMNiAVXacAADbRCiUJ2E119.jpg",
        import.meta.url
      ),
    },
    {
      year: "2018",
      title: "港珠澳大桥项目首推合作查验台",
      desc: "2018年，港珠澳大桥项目首推合作查验台，开创“合作查验，一次放行”",
      url: new URL(
        "../../assets/img/CgAG0mITMOGANhfAAADgIR4U9Eo693.jpg",
        import.meta.url
      ),
    },
    {
      year: "2019",
      title: "合作备忘录签署仪式",
      desc: "被广东省科技厅认定为广东省智慧口岸工程技术研究中心；大兴机场盛视科技多款新一代产品惊艳亮相；壮大国产阵营，弘扬民族品牌，盛视与华为签署战略合作协议；入选深圳五百强企业、深圳市民营骨干企业；入选深圳市软件业务收入百强企业",
      url: new URL(
        "../../assets/img/bca3cdc03bb9490c8222b72387623d94§20220218160225534∮1.png",
        import.meta.url
      ),
    },
    {
      year: "2020",
      title: "深交所A股挂牌上市",
      desc: "深交所A股挂牌上市；设立新技术研究院，公司布局AI新业务拓展；公司在DCASE2020国际声学顶级赛事首秀喜获国内第二、国际第四佳绩；荣膺深圳市科技进步奖二等奖；盛视科技多款防疫产品投入海关使用，外防输入，盛视技术保障各地国门安全",
      url: new URL(
        "../../assets/img/CgAG0mITMQCAFyW2AAFr33D0SUk479.jpg",
        import.meta.url
      ),
    },
    {
      year: "2021",
      title: "新技术研究院发布AI开放平台，盛视AI技术迈向多元化发展",
      desc: "荣获第十八届“深圳知名品牌”；设立智慧口岸海外事业部，布局海外市场；荣膺广东省科技进步奖二等奖；新技术研究院发布AI开放平台，盛视AI技术迈向多元化发展；认定为深圳市图像智能分析工程技术研究中心",
      url: new URL(
        "../../assets/img/CgAG0mITMY6ARE9CAADAhyVwK8g948.jpg",
        import.meta.url
      ),
    },
    {
      year: "2022",
      title: "海外事业部誓师出征",
      desc: "● 入选国家级制造业单项冠军示范企业   ● 盛视人脸识别算法在全球最权威测试中名列前茅   ● 喜获昇腾AI创新大赛2022深圳赛区金奖   ● 跻身2022中国上市公司创新500强   ●获批设立博士后创新实践基地   ●海外事业部誓师出征   ●武汉盛视大厦封顶   ●“盛视超脑”等多项产品荣获优秀产品、深圳企业创新纪录、创新产品推广应用目录等多项荣誉   ● 参与海南自由贸易港建设   ● 磨憨铁路口岸开通一周年，磨憨新一代公路智慧口岸2.0落地 ",
      url: new URL(
        "https://0.rc.xiniu.com/g4/M00/75/02/CgAG0mPHT9WAQrBWAAC9ny8vR9I291.jpg",
        import.meta.url
      ),
    },
  ];

  const contact = [
    {
      type: "电话",
      msg: "0755-83849888",
      icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIludmAEi0pAAAJPcvAM8w489.jpg",
    },
    {
      type: "全国服务热线",
      msg: "4001-800-969",
      icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIluvyAIe6CAAAKFPi2p1Y271.jpg",
    },
    {
      type: "传真",
      msg: "0755-83849210",
      icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIluymAS935AAAFDtH-CG8399.jpg",
    },
    {
      type: "联系邮箱",
      msg: "maxvision@maxvision.com.cn",
      icon: "	https://0.rc.xiniu.com/g4/M00/3E/90/CgAG0mIlu0eAVd-gAAAF6pdGZIU361.jpg",
    },
  ];

  const address = [
    {
      title: "总部地址",
      addressDet: "深圳市南山区高新北四道11号盛视大厦",
      mail: "518000",
      phone: "0755-83849888",
      iframeLink: `${new URL(
        "../maps/HQ.htm",
        import.meta.url
      )}?center=114.07414340383647,22.57044023439205#zoom=18#width=100%#height=340#markers=114.07488001435448,22.57046526345887#markerStyles=l,A#markerArr=%5B%7B%22index%22:%225c09beb5-49dc-4cf3-a4f9-0deffd166f32%22,%22name%22:%22%E6%80%BB%E9%83%A8%E5%9C%B0%E5%9D%80%22,%22address%22:%22%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%A6%8F%E7%94%B0%E5%8C%BA%E5%BD%A9%E7%94%B0%E8%B7%AF7018%E5%8F%B7%E6%96%B0%E6%B5%A9e%E9%83%BDA%E5%BA%A742%E3%80%8143%E3%80%8145%E6%A5%BC%22,%22point%22:%22114.07488001435448,22.57046526345887%22,%22tel%22:%220755-83849888%22%7D%5D`,
    },
    {
      title: "华中区域总部",
      addressDet: "武汉市东湖新技术开发区神墩三路60号盛视创新科技广场",
      mail: "430070",
      phone: "027-87288298",
      iframeLink: `${new URL(
        "../maps/R.htm",
        import.meta.url
      )}?center=114.41727101577911,30.51287924974775#zoom=17#width=100%#height=430#markers=114.41721262592137,30.51327254039856#markerStyles=l,A#markerArr=%5B%7B%22index%22:%2232c26029-ce5c-4ff1-b37e-f37bc7d46fe9%22,%22name%22:%22%E6%AD%A6%E6%B1%89%E7%A0%94%E5%8F%91%E4%B8%AD%E5%BF%83%22,%22address%22:%22%E6%B4%AA%E5%B1%B1%E5%8C%BA%E7%8F%9E%E5%96%BB%E8%B7%AF876%E5%8F%B7%E5%8D%8E%E5%B7%A5%E7%A7%91%E6%8A%80%E4%BA%A7%E4%B8%9A%E5%A4%A7%E5%8E%A6%22,%22point%22:%22114.41721262592137,30.51327254039856%22,%22tel%22:%22027-87288298%22%7D%5D`,
    },
    {
      title: "产品中心",
      addressDet: "东莞市茶山镇鞍月路2号",
      mail: "523380",
      phone: "",
      iframeLink: `${new URL(
        "../maps/P.htm",
        import.meta.url
      )}?center=113.893065,23.092052#zoom=18#width=100%#height=430#markers=113.893065,23.092052#markerStyles=l,A#markerArr=%5B%7B%22index%22:%2298914ed8-f9fb-4175-8074-e54fba387798%22,%22name%22:%22%E4%BA%A7%E5%93%81%E4%B8%AD%E5%BF%83%22,%22address%22:%22%E4%B8%9C%E8%8E%9E%E5%B8%82%E8%8C%B6%E5%B1%B1%E9%95%87%E9%9E%8D%E6%9C%88%E8%B7%AF%32%E5%8F%B7%34%E5%8F%B7%E5%8E%82%E6%88%BF%22,%22point%22:%22113.893065,23.092052%22,%22tel%22:%220755-23766840%22%7D%5D`,
    },
  ];
  return {
    culture,
    tabs,
    history,
    contact,
    address,
  };
};
