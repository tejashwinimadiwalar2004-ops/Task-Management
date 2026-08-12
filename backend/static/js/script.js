// ==========================
// TASKFLOW JAVASCRIPT
// ==========================

// Welcome message
console.log("TaskFlow Website Loaded Successfully!");

// ==========================
// SMOOTH SCROLLING
// ==========================

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
-
    link.addEventListener('click', function(e) {

        e.preventDefault();

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        if(targetSection){

            targetSection.scrollIntoView({

                behavior: 'smooth'

            });

        }

    });

});

// ==========================
// STICKY NAVBAR SHADOW
// ==========================

const navbar = document.querySelector('.navbar');

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    }

    else{

        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";

    }

});

// ==========================
// HERO BUTTON
// ==========================

const heroBtn = document.querySelector(".hero-btn");

heroBtn.addEventListener("click", () => {

    document.querySelector("#features").scrollIntoView({

        behavior:"smooth"

    });

});

// ==========================
// CARD ANIMATION
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px) scale(1)";

    });

});

// ==========================
// ACTIVE NAVIGATION
// ==========================

window.addEventListener("scroll",()=>{

    let current="";

    document.querySelectorAll("section").forEach(section=>{

        const sectionTop=section.offsetTop;

        if(scrollY>=sectionTop-200){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});