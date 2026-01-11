const observer_image_painting_piano = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = "translateX(0)";
        } else {
            entry.target.style.transform = "translateX(40vw)";
        }
    });
});
const observer_p_opacity = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            console.log("boom");
        } else {
            entry.target.style.opacity = "0";
        }
    });
});

let ravel_image = document.querySelector("#animated-image");
let ravel_blockquote = document.querySelector("blockquote")
window.addEventListener("load", function() {
    ravel_image.classList.add("slide-in");
    ravel_blockquote.style.opacity = "1";
})

let paintingPiano = document.querySelector("#misia-sert-piano");
observer_image_painting_piano.observe(paintingPiano);

let div_second_p = document.querySelector("#p-second")
let div_third_p = document.querySelector("#p-third");
let div_first_p = document.querySelector("#p-first");
let div_fourth_p = document.querySelector("#p-fourth");
[div_second_p, div_third_p, div_first_p, div_fourth_p].forEach(el => {
    observer_p_opacity.observe(el);
});