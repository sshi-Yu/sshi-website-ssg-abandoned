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