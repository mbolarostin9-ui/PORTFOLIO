
/* ==============================
   1. MENU RESPONSIVE
============================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});


/* Fermer le menu après un clic */

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });

});


/* ==============================
   2. CHANGEMENT DE LANGUE
============================== */

const language = document.getElementById("language");

const translations = {

    fr: {

        heroTitle: "Développeur Web",

        intro: "Je conçois des expériences web modernes, accessibles et adaptées aux besoins des utilisateurs.",

        aboutTitle: "À propos de moi",

        aboutText: "Je suis Mbola Rostin, passionné par le développement web et les solutions numériques. Je développe progressivement mes compétences en HTML, CSS et JavaScript à travers des projets pratiques.",

        skillsTitle: "Mes compétences",

        projectsTitle: "Mes projets",

        contactTitle: "Travaillons ensemble.",

        contactText: "Pour une collaboration, une opportunité ou simplement pour échanger, contactez-moi."

    },

    en: {

        heroTitle: "Web Developer",

        intro: "I build modern, accessible web experiences tailored to users' needs.",

        aboutTitle: "About me",

        aboutText: "I am Mbola Rostin, passionate about web development and digital solutions. I am steadily building my HTML, CSS and JavaScript skills through practical projects.",

        skillsTitle: "My skills",

        projectsTitle: "My projects",

        contactTitle: "Let's work together.",

        contactText: "For a collaboration, an opportunity or just a conversation, feel free to contact me."

    },

    mg: {

        heroTitle: "Mpamorona tranonkala",

        intro: "Mamorona tranonkala maoderina sy mora ampiasaina, mifanaraka amin'ny filàn'ny mpampiasa aho.",

        aboutTitle: "Mombamomba ahy",

        aboutText: "Mbola Rostin aho, liana amin'ny fampandrosoana tranonkala sy ny vahaolana nomerika. Manatsara tsikelikely ny fahaizako HTML, CSS ary JavaScript amin'ny alalan'ny tetikasa ampiharina aho.",

        skillsTitle: "Ny fahaiza-manaoko",

        projectsTitle: "Ny tetikasako",

        contactTitle: "Andao hiara-hiasa.",

        contactText: "Raha misy fiaraha-miasa na fahafahana tianao horesahina dia afaka mifandray amiko ianao."

    }

};


/* ==============================
   3. APPLICATION DES TRADUCTIONS
============================== */

function changeLanguage(lang) {

    const elements = {

        heroTitle: document.querySelector(".hero h2"),

        intro: document.querySelector(".intro"),

        aboutTitle: document.querySelector("#apropos .section-title"),

        aboutText: document.querySelector(".about-text"),

        skillsTitle: document.querySelector("#competences .section-title"),

        projectsTitle: document.querySelector("#projets .section-title"),

        contactTitle: document.querySelector("#contact .section-title"),

        contactText: document.querySelector("#contact > p:not(.eyebrow)")

    };

    Object.keys(elements).forEach(key => {

        if (elements[key]) {

            elements[key].textContent = translations[lang][key];

        }

    });

}


/* Écouter le changement de langue */

language.addEventListener("change", (event) => {

    changeLanguage(event.target.value);

    document.documentElement.lang = event.target.value;

});


/* ==============================
   4. ANIMATION DES SECTIONS
============================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});


document.querySelectorAll(".section").forEach(section => {

    observer.observe(section);

});


/* ==============================
   5. ANNÉE AUTOMATIQUE
============================== */

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


/* ==============================
   6. CONSOLE
============================== */

console.log("Portfolio MBOLA ROSTIN chargé avec succès !");
