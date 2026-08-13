<script setup>
import Crumbs from "../../components/BreadCrumbs/index.vue";

const banner = "https://0.rc.xiniu.com/g4/M00/55/20/CgAG0mKpau2ADxwpAAD1OlEh80c946.jpg";
const m_banner = "https://0.rc.xiniu.com/g4/M00/55/25/CgAG0mKpfgGAWK0DAAD1OqD4DX0713.jpg";

const phone = "https://0.rc.xiniu.com/g4/M00/5E/CD/CgAG0mLxr7KAVtpgAAFMa96iceo207.jpg";
const mail = "https://0.rc.xiniu.com/g4/M00/36/48/CgAG0mHmbeGAPn2EAACSpD9F0Q0918.jpg";

const checkedType = ref("");
const { tabs } = useInvestor();

const scrollTo = (eleId) => {
    try {
        let tmp = "";
        if (eleId.indexOf("#") >= 0) {
            tmp = eleId;
        } else {
            tmp = `#${eleId}`;
        }
        const ele = document.querySelector(tmp);
        ele.scrollIntoView({
            block: "center"
        });
    } catch (error) {
        console.log(error);
    }
}

const tabOnClick = (tab) => {
    if (tab.isFrame) {
        window.location.href = tab.link;
    } else {
        scrollTo(tab.targetEle);
    }
}

onMounted(() => {
    if (sessionStorage.getItem("anchor")) {
        scrollTo(sessionStorage.getItem("anchor"));
    }
})

useHead({
    title: "Investor",
})
</script>

<template>
    <div class="investor-page-wrap">
        <div class="investor-page">
            <div class="banner">
                <img :src="banner" class="hidden md:inline-block w-full" alt="">
                <img :src="m_banner" class="md:hidden inline-block w-full" alt="">
            </div>
            <div class="tabs h-20 xl:h-28 shadow-xl sticky top-0 bg-white z-20">

                <Crumbs />

                <div class="tab-con h-full xl:h-auto xl:w-[1280px] my-0 mx-auto">
                    <ul class="w-full h-full xl:h-auto xl:mt-[25px] flex justify-center items-center">
                        <li v-for="i in tabs" @click="tabOnClick(i)" :class="[checkedType == i.id && 'text-[#225195] ']"
                            class="w-full text-base text-center xl:text-2xl hover:text-[#225195]  cursor-pointer">
                            {{ i.tabName }}</li>
                    </ul>
                </div>
            </div>
            <div id="contact" class="contact w-full md:w-2/3 mx-auto">
                <div class="phone my-10 h-52 md:h-72 relative">
                    <img :src="phone" class="w-full h-full" alt="">
                    <div
                        class="info w-full absolute top-0 md:top-10 left-5 md:left-10 font-semibold text-sm md:text-2xl text-[#225195]">
                        <div class="title my-5">
                            <p>Contact</p>
                        </div>
                        <div class="msg text-sm md:text-xl font-normal">
                            <p>0755-83849249</p>
                        </div>
                    </div>
                </div>
                <div class="mail my-10 h-52 md:h-72 relative" style="minhei: 450px;">
                    <img :src="mail" class="w-full h-full" alt="">
                    <div
                        class="info absolute top-0 md:top-10 right-5 md:right-10 font-semibold text-sm md:text-2xl text-white">
                        <div class="title my-5 text-right">
                            <p>E-mail Address</p>
                        </div>
                        <div class="msg text-sm md:text-xl font-normal">
                            <p>investor@maxvision.com.cn</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang='scss'>
.investor-page-wrap {
    .phone {
        .info {
            .title {

                &::before {
                    content: "";
                    float: left;
                    width: 3px;
                    height: 28px;
                    background: rgba(10, 10, 118, 0.932);
                    margin-right: 20px;
                }

            }
        }
    }

    .mail {
        .info {
            .title {

                &::before {
                    content: "";
                    float: right;
                    width: 3px;
                    height: 28px;
                    background: white;
                    margin-left: 20px;
                }

            }
        }
    }

}
</style>