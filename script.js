document.querySelectorAll(".nav-toggle").forEach((toggle) => {
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

const services = [
  "Credit Card Cash Withdrawal",
  "Money Transfer",
  "Insurance",
  "GST Billing",
  "Account Opening"
];

const rotatingService = document.getElementById("rotating-service");
let serviceIndex = 0;

if (rotatingService) {
  setInterval(() => {
    serviceIndex = (serviceIndex + 1) % services.length;
    rotatingService.style.opacity = "0";
    setTimeout(() => {
      rotatingService.textContent = services[serviceIndex];
      rotatingService.style.opacity = "1";
    }, 180);
  }, 2200);
}

const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dot"));
let slideIndex = 0;
let sliderTimer;

function showSlide(index) {
  if (!slides.length) return;
  slideIndex = index;
  slides.forEach((slide, currentIndex) => {
    slide.classList.toggle("active", currentIndex === slideIndex);
  });
  dots.forEach((dot, currentIndex) => {
    dot.classList.toggle("active", currentIndex === slideIndex);
  });
}

function startSlider() {
  if (slides.length < 2) return;
  sliderTimer = setInterval(() => {
    showSlide((slideIndex + 1) % slides.length);
  }, 4200);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    clearInterval(sliderTimer);
    showSlide(index);
    startSlider();
  });
});

startSlider();

document.querySelectorAll(".faq-item").forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      openItem.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});