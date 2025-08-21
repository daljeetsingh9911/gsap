gsap.to("#page2 .box", {
    scale: 2,
    rotate: 360,
    duration: 1,
    scrollTrigger: {
        trigger: "#page2 .box",
        scroller: "body",
        scrub: true,
        start: "top 60% "
    }
});

gsap.to("#page3 .box", {
    scale: 2,
    rotate: 360,
    duration: 1,
    scrollTrigger: {
        trigger: "#page3 .box",
        scroller: "body",
        scrub: true,
        start: "top 60%",
    }
});

gsap.from("#page4 h1:first-child", {
    opacity: 0,
    x:"100%",
    scrollTrigger: {
        trigger: "#page4",
        scroller: "body",
        start: "top 50%",
        end: "top 30%",
        scrub: true,
        markers: true,

    }
});

gsap.from("#page4 h1:last-child", {
    x:"60%",
    scrollTrigger: {
        x: "-100%",
        trigger: "#page4",
        scroller: "body",
        start: "top 50%",
        end: "top 30%",
        scrub: true,
        markers: true,
    }
});