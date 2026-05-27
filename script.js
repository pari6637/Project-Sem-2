// SEARCH FUNCTION

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".deal-card");

    cards.forEach(card => {

        let title = card.querySelector("h4").innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});



// DARK MODE TOGGLE

const loginBtn = document.querySelector(".login");

let darkMode = false;

loginBtn.addEventListener("click", () => {

    if (!darkMode) {

        document.body.style.background =
            "linear-gradient(135deg,#111,#1e1e1e)";

        document.body.style.color = "white";

        document.querySelectorAll(".deals-box").forEach(box => {
            box.style.background = "#1f1f1f";
        });

        document.querySelectorAll(".categories").forEach(cat => {
            cat.style.background = "transparent";
        });

        document.querySelector(".top-header").style.background =
            "rgba(20,20,20,0.8)";

        darkMode = true;

    } else {

        document.body.style.background =
            "linear-gradient(135deg,#edf1f7,#dbe7ff)";

        document.body.style.color = "black";

        document.querySelectorAll(".deals-box").forEach(box => {
            box.style.background = "white";
        });

        document.querySelector(".top-header").style.background =
            "rgba(255,255,255,0.7)";

        darkMode = false;

    }

});




// HERO IMAGE SLIDER

const heroImage = document.querySelector(".hero-box img");

const images = [

    "7.jpg",

    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1600",

    "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1600",

    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600"

];

let index = 0;

setInterval(() => {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    heroImage.style.opacity = "0.4";

    setTimeout(() => {

        heroImage.src = images[index];

        heroImage.style.opacity = "1";

    }, 400);

}, 3500);




// PRODUCT CARD HOVER EFFECT

const cards = document.querySelectorAll(".deal-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-10px) scale(1.03)";

        card.style.boxShadow =
            "0 20px 40px rgba(0,0,0,0.18)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0px) scale(1)";

        card.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.08)";

    });

});




// IMAGE ZOOM EFFECT

const imagesAll = document.querySelectorAll(".deal-card img");

imagesAll.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.12)";
        img.style.transition = "0.4s";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});




// CATEGORY HOVER EFFECT

const categories = document.querySelectorAll(".cat");

categories.forEach(cat => {

    cat.addEventListener("mouseenter", () => {

        cat.style.transform = "translateY(-8px)";
        cat.style.boxShadow =
            "0 15px 35px rgba(0,0,0,0.15)";

    });

    cat.addEventListener("mouseleave", () => {

        cat.style.transform = "translateY(0px)";
        cat.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.06)";

    });

});




// BUTTON RIPPLE EFFECT

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(
            button.clientWidth,
            button.clientHeight
        );

        const radius = diameter / 2;

        circle.style.width =
            circle.style.height =
            `${diameter}px`;

        circle.style.left =
            `${e.clientX - button.offsetLeft - radius}px`;

        circle.style.top =
            `${e.clientY - button.offsetTop - radius}px`;

        circle.style.position = "absolute";

        circle.style.borderRadius = "50%";

        circle.style.transform = "scale(0)";

        circle.style.animation = "ripple 600ms linear";

        circle.style.backgroundColor =
            "rgba(255,255,255,0.7)";

        const ripple =
            button.getElementsByClassName("ripple")[0];

        if (ripple) {
            ripple.remove();
        }

        circle.classList.add("ripple");

        button.appendChild(circle);

    });

});




// AUTO FADE-IN ANIMATION

const sections = document.querySelectorAll(
    ".deals, .hero, .categories"
);

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            section.style.opacity = "1";

            section.style.transform = "translateY(0px)";

            section.style.transition = "0.8s";

        }

    });

});




// INITIAL ANIMATION STATE

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(40px)";

});




// NOTIFICATION POPUP

function showNotification(message) {

    const notification =
        document.createElement("div");

    notification.innerText = message;

    notification.style.position = "fixed";

    notification.style.bottom = "20px";

    notification.style.right = "20px";

    notification.style.background = "#2874f0";

    notification.style.color = "white";

    notification.style.padding = "15px 25px";

    notification.style.borderRadius = "10px";

    notification.style.boxShadow =
        "0 10px 25px rgba(0,0,0,0.2)";

    notification.style.zIndex = "9999";

    notification.style.fontWeight = "600";

    notification.style.animation =
        "fadeIn 0.3s ease";

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.remove();

    }, 2500);

}




// VIEW ALL BUTTON CLICK

const viewButtons =
    document.querySelectorAll(".deals-header button");

viewButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        showNotification(
            "Loading More Products..."
        );

    });

});