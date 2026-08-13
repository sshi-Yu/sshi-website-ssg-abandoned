export default defineNuxtRouteMiddleware((to, from) => {
    const router = useRouter();

    if (process.client) {
        setBreadCrumb(to, router.getRoutes())
        // 单域名部署多服务时使用
        if (!to.path.includes("/ens")) {
            return navigateTo({
                ...to,
                path: `/ens${to.path}`
            })
        }
    };


})

function setBreadCrumb(to, routes) {
    const crumbsStore = useBreadcrumbsStore();
    if (routes) {
        const {
            id,
            type,
            typeName
        } = to.query;
        if (to.path.includes("product")) {
            productHandler(id, typeName, type, to);
            return;
        }
        if (to.path.includes("solution")) {
            solutionHandler(id, type, to);
            return;
        }
        if (to.path.includes("newsClass")) {
            crumbsStore.SET_CRUMBS_LV_2({
                label: "News center",
                path: "/newsClass"
            })
            return;
        }
        if (to.path.includes("investor")) {
            console.log(11111111);
            crumbsStore.SET_CRUMBS_LV_2({
                label: "Investor",
                path: "/investor"
            })
            return;
        }
        if (to.path.includes("profile")) {
            crumbsStore.SET_CRUMBS_LV_2({
                label: "About us",
            })
            return;
        }
    }
}

function productHandler(id, typeName, type, to) {
    const menus = useMenuTreeStore().value;

    const crumbsStore = useBreadcrumbsStore();
    if (!id && !type) {
        crumbsStore.SET_CRUMBS_LV_2({
            label: menus[0].childrenMenus[0].menu,
            path: "/productClass",
            params: {
                id
            }
        })
        crumbsStore.SET_CRUMBS_LV_3({
            label: menus[0].childrenMenus[0].childrenMenus[0].menu,
            path: "/productClass",
            params: {
                id
            }
        })
        return;
    }
    for (const secMenu of menus[0].childrenMenus) {
        if (type && type === secMenu.id) {
            crumbsStore.SET_CRUMBS_LV_2({
                label: secMenu.menu,
                path: "/productClass",
                params: {
                    id
                }
            })
            crumbsStore.SET_CRUMBS_LV_3({
                label: secMenu.childrenMenus[0].menu,
            })
            return;
        }
        for (const trdMenu of secMenu.childrenMenus) {
            if (to.path.includes("productClass")) {
                if (trdMenu.id === id) {
                    crumbsStore.SET_CRUMBS_LV_2({
                        label: secMenu.menu,
                    })
                    crumbsStore.SET_CRUMBS_LV_3({
                        label: trdMenu.menu,
                    })
                    return;
                }
            } else {
                for (const fthMenu of trdMenu.childrenMenus) {
                    if (to.path.includes("productList") && fthMenu.id === id) {
                        crumbsStore.SET_CRUMBS_LV_2({
                            label: secMenu.menu,
                            path: "/productClass",
                            // params: {
                            //   id: trdMenu.id
                            // }
                        });
                        crumbsStore.SET_CRUMBS_LV_3({
                            label: trdMenu.menu,
                            path: "/productClass",
                            params: {
                                id: trdMenu.id
                            }
                        });
                        crumbsStore.SET_CRUMBS_LV_4({
                            label: fthMenu.menu,
                        });
                        return;
                    }
                    for (const products of fthMenu.productList) {
                        if (to.path.includes("productDetail") && products.id === id) {
                            crumbsStore.SET_CRUMBS_LV_2({
                                label: secMenu.menu,
                                path: "/productClass",
                            });
                            crumbsStore.SET_CRUMBS_LV_3({
                                label: trdMenu.menu,
                                path: "/productClass",
                                params: {
                                    id: trdMenu.id
                                }
                            });
                            crumbsStore.SET_CRUMBS_LV_4({
                                label: fthMenu.menu,
                                path: "/productList",
                                params: {
                                    id: fthMenu.id,
                                    typeName
                                }
                            });
                            crumbsStore.SET_CRUMBS_LV_5({
                                label: products.productName,
                            });
                            return;
                        }
                    }
                }
            }

        }
    }
}

function solutionHandler(id, type, to) {
    const menus = useMenuTreeStore().value;
    const crumbsStore = useBreadcrumbsStore();

    if (!id || type === "sol") {
        crumbsStore.SET_CRUMBS_LV_2({
            label: "Industry scheme",
            path: "/solutionClass",
            params: {
                type
            }
        })
        crumbsStore.SET_CRUMBS_LV_3({
            label: menus[1].childrenMenus[0].menu,
            path: "/solutionClass",
            params: {
                id
            }
        })
        return;
    }

    if (id) {
        for (const sol of menus[1].childrenMenus) {
            if (to.path.includes("solutionClass") && sol.id === id) {
                crumbsStore.SET_CRUMBS_LV_2({
                    label: "Industry scheme",
                    // path: "/solutionClass",
                })
                crumbsStore.SET_CRUMBS_LV_3({
                    label: sol.menu,
                    path: "/solutionClass",
                    params: {
                        id
                    }
                })
                return;
            }
            for (const scenario of sol.scenarioList) {
                if (to.path.includes("solutionDetail") && scenario.id === id) {
                    crumbsStore.SET_CRUMBS_LV_2({
                        label: "Industry scheme",
                        path: "/solutionClass",
                    })
                    crumbsStore.SET_CRUMBS_LV_3({
                        label: sol.menu,
                        path: "/solutionClass",
                        params: {
                            id: sol.id
                        }
                    })
                    crumbsStore.SET_CRUMBS_LV_4({
                        label: scenario.title,
                    })
                    return;
                }
            }

        }
    }
}