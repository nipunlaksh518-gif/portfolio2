// 1. Typing Animation Feature (Hero Section)
const textArray = ["NIPUNA LAKSHAN"];
let textIndex = 0;
let charIndex = 0;
const typingSpeed = 100;
const erasingSpeed = 50;
const newTextDelay = 2000;

const dynamicText = document.querySelector(".highlight");

function type() {
    if (dynamicText) {
        if (charIndex < textArray[textIndex].length) {
            dynamicText.textContent += textArray[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }
}

function erase() {
    if (dynamicText) {
        if (charIndex > 0) {
            dynamicText.textContent = textArray[textIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textIndex++;
            if (textIndex >= textArray.length) textIndex = 0;
            setTimeout(type, typingSpeed + 1100);
        }
    }
}

// Document Load වුණාම Typing start වෙනවා
document.addEventListener("DOMContentLoaded", function() {
    if (dynamicText) {
        dynamicText.textContent = "";
        setTimeout(type, newTextDelay);
    }
});


// 2. Nav Bar Active Link Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll("header nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLi.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            a.classList.add("active");
        }
    });
});