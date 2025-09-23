import ExploreSlider from "./src/explore-slider.js";
import BtnUp from "./src/btn-up.js";
import Modal from "./src/modal.js";

ExploreSlider()
BtnUp()
Modal({
  modal: 'modal-container',
  btnOpen: 'btn-buy-tickets'
});
 
/* -----------------------------------BURGER MENU----------------------------------------- */
const header = document.querySelector(".header");
const welcome = document.querySelector(".section-welcome");
const burger = document.getElementById("burger");
const nav = document.getElementById("header-nav");

burger.addEventListener("click", () => {

    const isMobileWidth1024 = window.matchMedia('(max-width: 1024px)').matches;
    const isMobileWidth768 = window.matchMedia('(max-width: 768px)').matches;

    if (isMobileWidth768) {
        header.classList.remove("open_1024");
        header.classList.toggle("open_768");
        nav.addEventListener('click', () => {
            header.classList.remove("open_768");
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            document.querySelector('.section-welcome-content').style.display = "block";
        })
    } else if (isMobileWidth1024) {
        header.classList.remove("open_768");
        header.classList.toggle("open_1024");
        nav.addEventListener('click', () => {
            header.classList.remove("open_1024");
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            document.querySelector('.section-welcome-content').style.display = "block";
        })
    }

    if (header.classList.contains("open_1024") || header.classList.contains("open_768")) {
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        document.querySelector('.section-welcome-content').style.display = "none";
        nav.classList.add("nav-burger");
    } else {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        document.querySelector('.section-welcome-content').style.display = "block";
    }
});

nav.addEventListener('click', event => {
    event._isClickWithInMenu = true;
});

burger.addEventListener('click', event => {
    event._isClickWithInMenu = true;
});

document.body.addEventListener('click', event => {
    if (event._isClickWithInMenu) return;
    if (header.classList.contains("open_1024")){
        header.classList.remove("open_1024");
        document.querySelector('.section-welcome-content').style.display = "block";
    } else if (header.classList.contains("open_768")) {
        header.classList.remove("open_768");
    }

    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
});