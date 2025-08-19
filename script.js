gsap.to("#page1 .box", { duration: 1,delay:1, scale: 2 });

gsap.to("#page2 .box", { 
    duration: 1,
    scale: 2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page2 .box",
        scroller: "body",
        markers: true,
        scrub: true
    }
});

gsap.to("#page3 .box", { 
    duration: 1,
    scale: 2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page3 .box",
        scroller: "body",
        markers: true,
        scrub: true
    }
});

gsap.to("#page4 .box", { 
    duration: 1,
    scale: 2,
    rotate:360,
    scrollTrigger: {
        trigger: "#page4 .box",
        scroller: "body",
        markers: true,
        scrub: true
    }
});
