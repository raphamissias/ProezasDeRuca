const presentation = document.querySelector(".presentation");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const light = document.querySelector(".light");
const blob = document.querySelector(".blob");

const colors = [
  ["#DBC3D9", "#F3E4F1"],
  ["#E6A168", "#F4D2B6"],
  ["#D9B594", "#F2E3D3"],
  ["#A45E44", "#D8A38C"],
];

let index = 0;

function changeSlide() {
  slides[index].classList.remove("active");
  dots[index].classList.remove("active");

  index = (index + 1) % slides.length;

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  presentation.style.background = `linear-gradient(135deg, ${colors[index][0]}, ${colors[index][1]})`;

  blob.style.background = `radial-gradient(circle, ${colors[index][0]}, transparent 70%)`;
}

setInterval(changeSlide, 5000);

const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

sections.forEach((section) => observer.observe(section));

document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector(".hero video");
  if (video) {
    video.muted = true;
    video.play();
  }
});
