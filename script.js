gsap.to("#page2 h1",{
    transform:"translateX(-40%)",
    duration:3,
    scrollTrigger: {
        trigger: "#page2",
        scroller: "body",
        start: "top 0%",
        end: "top -100%", // its should goes in negative in case of pin
        markers: true,
        scrub: true,
        pin:true,
    }
})