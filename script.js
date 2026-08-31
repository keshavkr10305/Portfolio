/* =========================
   MOBILE NAVIGATION
========================= */

const menuButton =
    document.getElementById("menu");

const navigation =
    document.getElementById("nav");


menuButton.addEventListener("click", function () {

    navigation.classList.toggle("open");

});


/* Close mobile menu after
   clicking a navigation link */

const navigationLinks =
    navigation.querySelectorAll("a");


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("open");

    });

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },

        {
            threshold: 0.12
        }

    );


const revealElements =
    document.querySelectorAll(".reveal");


revealElements.forEach(function (element) {

    observer.observe(element);

});