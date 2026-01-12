/* =========================
   Intersection Observers
   ========================= */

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
        } else {
            entry.target.style.opacity = "0";
        }
    });
});

const observer_fifth_img = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = "translateX(0)";
            console.log("boom1");
        } else {
            entry.target.style.transform = "translateX(-8rem)";
        }
    });
});

const observer_fifth_hr = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.height = "20rem";
            console.log("boom2");
        } else {
            entry.target.style.height = "0";
        }
    });
});


/* =========================
   Initial Load Animations
   ========================= */

let ravel_image = document.querySelector("#animated-image");
let ravel_blockquote = document.querySelector("blockquote");

window.addEventListener("load", function () {
    ravel_image.classList.add("slide-in");
    ravel_blockquote.style.opacity = "1";
});


/* =========================
   Intro Section Observers
   ========================= */

let paintingPiano = document.querySelector("#misia-sert-piano");
observer_image_painting_piano.observe(paintingPiano);

let div_first_p  = document.querySelector("#p-first");
let div_second_p = document.querySelector("#p-second");
let div_third_p  = document.querySelector("#p-third");
let div_fourth_p = document.querySelector("#p-fourth");
let div_five_p   = document.querySelector("#p-five");
let div_six_p    = document.querySelector("#p-six");

[
    div_second_p,
    div_third_p,
    div_first_p,
    div_fourth_p,
    div_five_p,
    div_six_p
].forEach(el => {
    observer_p_opacity.observe(el);
});


/* =========================
   Fifth Section Movers
   ========================= */

let div_fifth_img = document.querySelector("#intro-fifth-mover img");
let div_fifth_hr  = document.querySelector("#intro-fifth-mover hr");
let div_third_hr  = document.querySelector("#intro-third hr");

observer_fifth_img.observe(div_fifth_img);
observer_fifth_hr.observe(div_fifth_hr);
observer_fifth_hr.observe(div_third_hr);


/* =========================
   Repertoire Section
   ========================= */

let compositions_p = document.querySelector("#Repertoire p");
observer_p_opacity.observe(compositions_p);

const observer_compositions_hr = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = "40rem";
            console.log("boom2");
        } else {
            entry.target.style.width = "0";
        }
    });
});

let compositions_hr = document.querySelector("#Repertoire hr");
observer_compositions_hr.observe(compositions_hr);