/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

});


/* Close mobile menu when clicking link */

document.querySelectorAll("#mobileMenu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.add("hidden");

    });

});



/* =====================================================
   NAVBAR SCROLL EFFECT
===================================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});



/* =====================================================
   TYPING EFFECT
===================================================== */

const typingElement =
    document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "Associate Software Engineer",
    "Frontend Developer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

    const currentRole =
        roles[roleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentRole.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}


typeEffect();



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});



/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});



/* =====================================================
   CONTACT FORM
===================================================== */

/* =====================================================
   CONTACT FORM - WEB3FORMS
===================================================== */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

const submitBtn =
    document.getElementById("submitBtn");

const buttonText =
    document.getElementById("buttonText");

const buttonIcon =
    document.getElementById("buttonIcon");


contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();


    /* Disable button while sending */

    submitBtn.disabled = true;

    submitBtn.style.opacity = "0.7";

    buttonText.textContent = "Sending...";

    buttonIcon.className =
        "fa-solid fa-spinner fa-spin";


    /* Get form data */

    const formData =
        new FormData(contactForm);


    const object =
        Object.fromEntries(formData);


    const json =
        JSON.stringify(object);


    try {

        /* Send form to Web3Forms */

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: json
            }
        );


        const result =
            await response.json();


        /* SUCCESS */

        if (response.status === 200) {

            formMessage.textContent =
                "✓ Message sent successfully! I'll get back to you soon.";

            formMessage.classList.remove(
                "hidden",
                "text-red-400"
            );

            formMessage.classList.add(
                "text-green-400"
            );


            /* Clear form */

            contactForm.reset();


            /* Reset button */

            buttonText.textContent =
                "Message Sent";

            buttonIcon.className =
                "fa-solid fa-check";


            /* Restore button */

            setTimeout(() => {

                buttonText.textContent =
                    "Send Message";

                buttonIcon.className =
                    "fa-solid fa-paper-plane";

                submitBtn.disabled = false;

                submitBtn.style.opacity = "1";

            }, 3000);


        } else {

            /* ERROR */

            formMessage.textContent =
                result.message ||
                "Something went wrong. Please try again.";

            formMessage.classList.remove(
                "hidden",
                "text-green-400"
            );

            formMessage.classList.add(
                "text-red-400"
            );


            submitBtn.disabled = false;

            submitBtn.style.opacity = "1";

            buttonText.textContent =
                "Send Message";

            buttonIcon.className =
                "fa-solid fa-paper-plane";

        }


    } catch (error) {

        console.error(
            "Contact form error:",
            error
        );


        formMessage.textContent =
            "Unable to send message. Please try again later.";

        formMessage.classList.remove(
            "hidden",
            "text-green-400"
        );

        formMessage.classList.add(
            "text-red-400"
        );


        submitBtn.disabled = false;

        submitBtn.style.opacity = "1";

        buttonText.textContent =
            "Send Message";

        buttonIcon.className =
            "fa-solid fa-paper-plane";

    }


    /* Hide message after 5 seconds */

    setTimeout(() => {

        formMessage.classList.add("hidden");

    }, 5000);

});



/* =====================================================
   BACK TO TOP
===================================================== */

const topBtn =
    document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.remove("hidden");

    } else {

        topBtn.classList.add("hidden");

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   PROJECTS (deployed first) + SHOW MORE / SHOW LESS
===================================================== */

const GH = "https://github.com/Abiramik-2004/";

/* Add a `live` URL to any project once it is deployed,
   and move it to the top of this list. */
const projects = [
    {
    title: "InterviewFly",
    category: "DESKTOP APP",
    icon: "fa-laptop-code",
    image: "assets/image13.png",
    desc: "An AI-powered interview preparation application that helps users practice technical and behavioral interviews, analyze coding problems, import resumes, and receive AI-generated feedback using multiple AI providers.",
    tags: ["React", "TypeScript", "Vite", "Electron", "Groq API", "Gemini API", "OpenRouter", "Deepgram", "Vitest"],
    live: "https://interviewfly.vercel.app/",
    repo: GH + "InterviewFly"
    },
    {
        title: "YatraTrails", category: "CLIENT PROJECT", icon: "fa-plane-departure",
        image: "assets/image1.png",
        desc: "A travel-focused application developed for a client, providing travel-related features. My most recently updated project.",
        tags: ["Travel", "Client Work"],
        client: true,
        live: "https://abiramik-2004.github.io/yatratrails/", repo: GH + "yatratrails"
    },
    {
        title: "Ticket Management System", category: "FULL STACK", icon: "fa-ticket",
        image: "assets/image2.png",
        desc: "A ticket management application created for an assignment.",
        features: ["Ticket creation, updating and deletion", "Status management", "User and admin ticket handling"],
        tags: ["CRUD", "Assignment"],
        live: "https://ticket-management-system-xwv7.onrender.com/",repo: GH + "Ticket-Management-System"
    },
    {
        title: "Weather App", category: "WEB APP", icon: "fa-cloud-sun",
        image: "assets/project3.jpg",
        desc: "A web application that retrieves real-time weather information for user-selected locations.",
        tags: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
        live: "https://weatherappbyabi.netlify.app/", repo: GH + "WeatherApp"
    },
    {
        title: "Blind Assistance System", category: "AI / COMPUTER VISION", icon: "fa-eye",
        image: "assets/project2.jpg",
        desc: "An AI-powered assistance system that helps visually impaired users detect obstacles and navigate safely, with about 90% obstacle-detection accuracy.",
        tags: ["YOLOv8", "OpenCV", "Python", "Voice Recognition", "Map Navigation"],
        repo: GH + "Blind_Assistance"
    },
    {
        title: "Echoknight", category: "GAME DEVELOPMENT", icon: "fa-chess-knight",
        image: "assets/project1.jpg",
        desc: "A chess application that uses voice recognition so users can speak chess moves and positions, combining chess gameplay with voice-controlled commands.",
        tags: ["Voice Recognition", "Chess", "AI Opponent"],
        repo: GH + "Echoknight"
    },
    {
        title: "RAG Chatbot", category: "AI / LLM", icon: "fa-robot",
        image: "assets/image3.png",
        desc: "A Retrieval-Augmented Generation chatbot that combines document retrieval with large language models to produce informed responses.",
        tags: ["LangChain", "Cohere", "OpenAI", "Google Generative AI", "Hugging Face"],
        repo: GH + "RAG-chatbot"
    },
    
    {
        title: "OTT Platform", category: "WEB APP", icon: "fa-film",
        image: "assets/image4.png",
        desc: "A simple streaming platform that lets users browse and watch video content, demonstrating practical web-development concepts through a media-oriented interface.",
        tags: ["Web Development", "Streaming UI"],
        repo: GH + "OttPlatform"
    },
    {
        title: "To-Do List", category: "BACKEND", icon: "fa-list-check",
        image: "assets/image5.png",
        desc: "A Spring Boot CRUD application for managing daily tasks.",
        tags: ["Java", "Spring Boot", "REST APIs", "Database"],
        repo: GH + "To_Do_List"
    },
    {
        title: "Personal Expense Tracker", category: "WEB APP", icon: "fa-wallet",
        image: "assets/image6.png",
        desc: "An application for recording and managing personal expenses.",
        features: ["Expense entry", "Categorization", "Balance tracking", "Spending review"],
        tags: ["Finance", "CRUD"],
        repo: GH + "Personal-Expense-Tracker"
    },
    {
        title: "Student Management System", category: "FULL STACK", icon: "fa-user-graduate",
        image: "assets/image7.png",
        desc: "A basic system for managing student records.",
        features: ["Add, view, update and delete student information"],
        tags: ["CRUD", "Records"],
        repo: GH + "Student_Management_System"
    },
    {
        title: "Quiz Application", category: "WEB APP", icon: "fa-circle-question",
        image: "assets/image8.png",
        desc: "An application for creating or taking quizzes, demonstrating interactive application logic and score handling.",
        tags: ["Interactive Logic", "Scoring"],
        repo: GH + "QuizApplication"
    },
    {
        title: "Notes Application", category: "WEB APP", icon: "fa-note-sticky",
        image: "assets/image9.png",
        desc: "A project for creating, storing, and managing personal notes.",
        tags: ["CRUD", "Storage"],
        repo: GH + "Notes-Application"
    },
    {
        title: "Music Player", category: "WEB APP", icon: "fa-music",
        image: "assets/image10.png",
        desc: "A browser-based music player with play, pause, and song-management functionality.",
        tags: ["HTML", "CSS", "JavaScript"],
        repo: GH + "Music_Player"
    },
    {
        title: "Rock Paper Scissors", category: "GAME", icon: "fa-hand-scissors",
        image: "assets/image11.png",
        desc: "An interactive browser game where users compete against the computer, with real-time scores and result calculation.",
        tags: ["JavaScript", "Game Logic"],
        repo: GH + "Rock_Paper_Scissors-Game"
    },
    {
        title: "Sudoku", category: "GAME", icon: "fa-table-cells",
        image: "assets/image12.png",
        desc: "A Sudoku puzzle implementation demonstrating algorithmic problem solving, validation, and puzzle-solving logic.",
        tags: ["Algorithms", "Validation"],
        repo: GH + "Sudoku"
    }
];

const PROJECTS_VISIBLE = 3;

const projectGrid = document.getElementById("projectGrid");
const toggleProjects = document.getElementById("toggleProjects");
const toggleText = document.getElementById("toggleText");
const projectCount = document.getElementById("projectCount");

function projectCard(p, index) {

    const badge = p.live
        ? '<span class="live-badge">LIVE</span>'
        : p.client ? '<span class="client-badge">CLIENT</span>' : "";

    const media = p.image
        ? `<div class="project-image">${badge}<img src="${p.image}" alt="${p.title}" loading="lazy">
             <div class="project-overlay"><a href="${p.live || p.repo}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.title}">
             <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></div>`
        : `<div class="project-image icon-only" style="position:relative">${badge}<i class="fa-solid ${p.icon}"></i></div>`;

    const features = p.features
        ? `<ul class="project-features">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>` : "";

    const links =
        (p.live ? `<a class="live-link" href="${p.live}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-globe"></i> Live Demo</a>` : "") +
        `<a href="${p.repo}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> Repository</a>` +
        (p.extraLinks || []).map(l => `<a href="${l[1]}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> ${l[0]}</a>`).join("");

    const card = document.createElement("div");
    card.className = "project-card" + (index >= PROJECTS_VISIBLE ? " is-hidden" : "");
    card.innerHTML = `${media}
        <div class="p-6">
            <span class="project-category">${p.category}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            ${features}
            <div class="flex flex-wrap gap-2 mt-5">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="project-links">${links}</div>
        </div>`;
    return card;
}

projects.forEach((p, i) => projectGrid.appendChild(projectCard(p, i)));

const hiddenCards = () => projectGrid.querySelectorAll(".project-card:nth-child(n+" + (PROJECTS_VISIBLE + 1) + ")");

function updateProjectUI(expanded) {
    toggleProjects.setAttribute("aria-expanded", expanded);
    toggleText.textContent = expanded ? "Show Less" : "Show More (" + (projects.length - PROJECTS_VISIBLE) + " more)";
    projectCount.textContent = expanded
        ? "Showing all " + projects.length + " projects"
        : "Showing " + PROJECTS_VISIBLE + " of " + projects.length + " projects";
}

toggleProjects.addEventListener("click", () => {

    const expanded = toggleProjects.getAttribute("aria-expanded") === "true";

    if (!expanded) {
        hiddenCards().forEach((c, i) => {
            c.classList.remove("is-hidden");
            c.style.animationDelay = (i * 60) + "ms";
            c.classList.add("fade-in");
        });
    } else {
        hiddenCards().forEach(c => c.classList.add("is-hidden"));
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    }

    updateProjectUI(!expanded);
});

updateProjectUI(false);
