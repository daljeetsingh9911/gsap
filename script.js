const cursor = document.getElementById("cursor");
const image = document.getElementById("image");
const container = document.getElementsByClassName("container");
//Cursor Movements
document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
        duration: 0.5,
        ease: "ease.out(1.0, 0.2)",
        x: e.x,
        y: e.y,
    });
});


//entering move on image
image.addEventListener("mouseenter", () => {
    cursor.innerHTML = "View more";
    gsap.to(cursor, {
        duration: 0.5,
        ease: "ease.in(1.0, 0.2)",
        scale: 2,
        backgroundColor: "#11111136",   
    });
});


//leaving move on image
image.addEventListener("mouseleave", () => {
    cursor.innerHTML = "";
    gsap.to(cursor, {
        duration: 0.5,
        ease: "ease.out(1.0, 0.2)",
        scale: 1,
        backgroundColor: "#FFFF"
    });
});