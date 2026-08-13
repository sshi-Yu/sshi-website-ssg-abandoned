export function setActiveTab() {
    const tabItems = document.querySelectorAll('[anchor-point-target]');
    let sections = [];

    // 遍历 tab 元素，根据 anchor-point-target 属性获取对应的部分元素
    tabItems.forEach((item) => {
        const targetId = item.getAttribute('anchor-point-target');
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            sections.push(targetSection);
        }
    });

    let observer = new IntersectionObserver(
        (entries) => {
            let visibleEntry = null;
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibleEntry = entry;
                }
            });

            if (visibleEntry) {
                tabItems.forEach((item) => {
                    item.classList.remove('anchor-tab-active');
                    item.classList.remove('anchor-tab-deactive');
                    if (item.getAttribute('anchor-point-target') === visibleEntry.target.id) {
                        item.classList.add('anchor-tab-active');
                    }else{
                        item.classList.add('anchor-tab-deactive');
                    }
                });
            }
        }, {
            rootMargin: '-380px 0px -380px 0px',
            threshold: [0]
        } // 设置 threshold 参数为 [0]
    );

    sections.forEach((section) => {
        observer.observe(section);
    });

    return () => {
        sections.forEach((section) => {
            observer.unobserve(section);
        });
    };
}