// Skills shown as pins on the chip. Change these to your own.
// Keep it an even number so both sides of the chip match.
const pins = [
  { name: "C++", note: "My main language for Arduino and microcontroller programming." },
  { name: "Arduino", note: "Where most of my IoT and electronics projects start." },
  { name: "8086 ASM", note: "Learned how a CPU really works, one register at a time." },
  { name: "Python", note: "For scripts, quick tools, and anything that needs to be done fast." },
  { name: "Java", note: "Object-oriented programming, data structures and algorithms." },
  { name: "SQL", note: "Designing and querying databases for my apps." },
  { name: "TCP/IP", note: "Covered end to end through three CCNAv7 courses." },
  { name: "VLANs", note: "Segmenting networks and setting up routing and switching." },
  { name: "Security", note: "Fortinet and Sophos certified, plus an OJT security program." },
  { name: "JS/HTML", note: "Web basics. This whole site is hand-written in them." },
  { name: "Figma", note: "Mocking up user interfaces before building them." },
  { name: "Android", note: "Building mobile apps in Android Studio." },
];

const pinsLeft = document.getElementById("pinsLeft");
const pinsRight = document.getElementById("pinsRight");
const readout = document.getElementById("readout");

// Real DIP chips number pins down the left side, then back UP the right side
const half = Math.ceil(pins.length / 2);
let selectedPin = null;

pins.forEach((pin, i) => {
  const num = i + 1;
  const el = document.createElement("button");
  el.type = "button";
  el.className = "pin";
  el.innerHTML = `<span class="pin-name">${pin.name}</span><span class="pin-leg">${num}</span>`;

  const show = () => {
    readout.textContent = `PIN ${num} · ${pin.name.toUpperCase()} — ${pin.note}`;
  };

  el.addEventListener("mouseenter", show);
  el.addEventListener("focus", show);

  // on phones there's no hover, so tapping keeps the pin highlighted
  el.addEventListener("click", () => {
    if (selectedPin) selectedPin.classList.remove("selected");
    el.classList.add("selected");
    selectedPin = el;
    show();
  });

  if (i < half) {
    pinsLeft.appendChild(el);
  } else {
    pinsRight.prepend(el);
  }
});


// Dark mode. The button shows a moon in light mode and a sun in dark mode.
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
}

const savedTheme = getSavedTheme();
if (savedTheme) {
  root.dataset.theme = savedTheme;
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.dataset.theme = "dark";
}

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // private browsing or storage blocked, not a big deal
  }
});


// Highlight the nav link for whatever section is on screen
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section").forEach((section) => observer.observe(section));


// Fade sections in as you scroll down to them
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll("main section:not(.hero)").forEach((section) => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});


// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
