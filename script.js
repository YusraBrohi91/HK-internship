
const slidesData = [

    {
        number: "01 / 03",
        title: "Creative <span>Web</span> Development",
        description:
            "Building modern, responsive and user-friendly websites that bring creative ideas to life.",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85",
        button: "Explore Projects",
        link: "#projects",
        alt: "Web developer working on a computer"
    },

    {
        number: "02 / 03",
        title: "Innovative <span>Digital</span> Solutions",
        description:
            "Transforming ideas into powerful digital experiences with creativity and modern technology.",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=85",
        button: "Learn More",
        link: "#about",
        alt: "Digital analytics and technology workspace"
    },

    {
        number: "03 / 03",
        title: "Design Your <span>Future</span>",
        description:
            "Discover new possibilities through innovative design, smart solutions and technology.",
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
        button: "Get In Touch",
        link: "#contact",
        alt: "Modern creative office workspace"
    }

];

const slider = document.getElementById("slider");
const dotsContainer = document.getElementById("sliderDots");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentSlide = 0;

let slideTimer;

function createSlides() {

    slidesData.forEach((slide, index) => {

        const slideElement = document.createElement("article");

        slideElement.classList.add("slide");

        if (index === 0) {
            slideElement.classList.add("active");
        }

        slideElement.setAttribute(
            "aria-hidden",
            index === 0 ? "false" : "true"
        );

        slideElement.innerHTML = `

            <img
                class="slide-image"
                src="${slide.image}"
                alt="${slide.alt}"
            >

            <div class="slide-content">

                <span class="slide-number">
                    ${slide.number}
                </span>

                <h1>${slide.title}</h1>

                <p>${slide.description}</p>

                <a href="${slide.link}" class="slide-button">
                    ${slide.button}
                </a>

            </div>

        `;

        slider.appendChild(slideElement);

        const dot = document.createElement("button");

        dot.classList.add("dot");

        dot.setAttribute(
            "aria-label",
            `Go to slide ${index + 1}`
        );

        if (index === 0) {
            dot.classList.add("active");
            dot.setAttribute("aria-current", "true");
        }

        dot.addEventListener("click", () => {
            showSlide(index);
            restartTimer();
        });

        dotsContainer.appendChild(dot);

    });

}

function showSlide(index) {

    const allSlides = document.querySelectorAll(".slide");
    const allDots = document.querySelectorAll(".dot");

    allSlides.forEach((slide, i) => {

        slide.classList.remove("active");

        slide.setAttribute("aria-hidden", "true");

        allDots[i].classList.remove("active");

        allDots[i].removeAttribute("aria-current");

    });


    currentSlide = (index + slidesData.length) % slidesData.length;

    allSlides[currentSlide].classList.add("active");

    allSlides[currentSlide].setAttribute("aria-hidden", "false");

    allDots[currentSlide].classList.add("active");

    allDots[currentSlide].setAttribute("aria-current", "true");

}

function nextSlide() {

    showSlide(currentSlide + 1);

}

function previousSlide() {

    showSlide(currentSlide - 1);

}

function startTimer() {

    clearInterval(slideTimer);

    slideTimer = setInterval(() => {

        nextSlide();

    }, 4500);

}

function restartTimer() {

    startTimer();

}

nextBtn.addEventListener("click", () => {

    nextSlide();

    restartTimer();

});

prevBtn.addEventListener("click", () => {

    previousSlide();

    restartTimer();

});

slider.addEventListener("mouseenter", () => {

    clearInterval(slideTimer);

});

slider.addEventListener("mouseleave", () => {

    startTimer();

});

document.querySelector(".hero").addEventListener("focusin", () => {

    clearInterval(slideTimer);

});

document.querySelector(".hero").addEventListener("focusout", (event) => {

    if (!event.currentTarget.contains(event.relatedTarget)) {
        startTimer();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        nextSlide();

        restartTimer();

    }

    if (event.key === "ArrowLeft") {

        previousSlide();

        restartTimer();

    }

});

createSlides();

startTimer();

console.log("NEXORA Hero Slider Loaded Successfully!");
