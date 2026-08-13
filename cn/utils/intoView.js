/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-01 13:26:39
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-17 10:46:18
 * @FilePath: \ssr-maxvision.com\utils\intoView.js
 */
export function handleIntoView(cb, eles) {
    const io = new IntersectionObserver(cb, {
        threshold: [0, 0.25, 0.5, 0.75, 1]
    });

    if (Array.isArray(eles)) {
        eles.forEach(i => io.observe(i))
    }else{
        io.observe(eles);
    }
}