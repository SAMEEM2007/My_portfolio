// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// ===================================
// DARK / LIGHT THEME
// ===================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  const isLight = document.body.classList.contains("light-theme");

  themeToggle.textContent = isLight ? "☾" : "☼";

  localStorage.setItem(
    "portfolio-theme",
    isLight ? "light" : "dark"
  );
});


// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !email || !message) {
    status.textContent = "Please complete all fields.";
    return;
  }

  const receiverEmail = "mohammodsameem786@gmail.com";

  const subject = encodeURIComponent(
    `Portfolio enquiry from ${name}`
  );

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  status.textContent = "Opening your email application...";

  window.location.href =
    `mailto:${receiverEmail}?subject=${subject}&body=${body}`;
});


// ===================================
// CURRENT YEAR
// ===================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ===================================
// BACK TO TOP
// ===================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }

      });

    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// ===================================
// ACTIVE NAVIGATION ON SCROLL
// ===================================

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {

  let activeSection = "";

  sections.forEach(section => {

    if (window.scrollY >= section.offsetTop - 170) {
      activeSection = section.id;
    }

  });

  navItems.forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${activeSection}`
    );

  });

});