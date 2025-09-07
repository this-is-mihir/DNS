// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Active Highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});

// Hero Animations
gsap.from(".hero-content h1", { y: 80, opacity: 0, duration: 1, ease: "power4.out" });
gsap.from(".hero-content p", { y: 50, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out" });
gsap.from(".hero-content .btn", { scale: 0.5, opacity: 0, duration: 1, delay: 0.6, ease: "back.out(1.7)" });

// Scroll Animations
gsap.utils.toArray("section").forEach((section) => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });
});

// Admission Form Submit
document.querySelector(".admission-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Your application has been submitted successfully!");
});

// Fees Download Button
document.querySelector(".download-btn").addEventListener("click", () => {
  alert("📥 Downloading Fee Structure PDF...");
});
