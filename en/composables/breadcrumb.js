export const useBreadcrumbsStore = () => {
    const map = new Map();
    map.set("level_1", {
        label: "Home",
        path: "/",
        params: null
    });
    const _crumbs = useState('_crumbs', () => map);

    function RESET_LOW_LEVEL(lv) { // 当一个lv被设置时，清空比其lv低的面包屑
        if (lv > 0 && lv < 6) {
            for (let i = lv + 1; i <= 6; i++) {
                _crumbs.value.set(`level_${i}`, {});
            }
        }
    }
    function SET_CRUMBS_LV_2(info, isClearLowlv = true) {
        _crumbs.value.set("level_2", info);
        if (isClearLowlv) RESET_LOW_LEVEL(2);
    }
    function SET_CRUMBS_LV_3(info, isClearLowlv = true) {
        _crumbs.value.set("level_3", info);
        if (isClearLowlv) RESET_LOW_LEVEL(3);
    }
    function SET_CRUMBS_LV_4(info, isClearLowlv = true) {
        _crumbs.value.set("level_4", info);
        if (isClearLowlv) RESET_LOW_LEVEL(4);
    }
    function SET_CRUMBS_LV_5(info, isClearLowlv = true) {
        _crumbs.value.set("level_5", info);
        if (isClearLowlv) RESET_LOW_LEVEL(5);
    }
    function SET_CRUMBS_LV_6(info, isClearLowlv = true) {
        _crumbs.value.set("level_6", info);
        if (isClearLowlv) RESET_LOW_LEVEL(6);
    }
    function init(key, val) {
        if (!key && !val) SET_CRUMBS_LV_2({});
        else {
            _crumbs.set(key, val);
        }
    }
    return {
        _crumbs,
        SET_CRUMBS_LV_2,
        SET_CRUMBS_LV_3,
        SET_CRUMBS_LV_4,
        SET_CRUMBS_LV_5,
        SET_CRUMBS_LV_6,
        init,
    }
}