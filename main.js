let menuBtn = document.getElementById("menuBtn");
let nav = document.getElementById("nav");
menuBtn.onclick = (e) => {
  nav.classList.toggle("active");
  e.stopPropagation();
};
document.addEventListener("click", (e) => {
  if (
    nav.classList.contains("active") &&
    !nav.contains(e.target) &&
    !menuBtn.contains(e.target)
  ) {
    nav.classList.remove("active");
  }
});
let hero = document.querySelector(".hero");
let images = [
  "imges/4s.jpg",
  "imges/6s.jpg",
  "imges/7s.jpg",
  "imges/1s.jpg",
  "imges/2z.jpg",
  "imges/1z.jpg",
];
let i = 0;
setInterval(() => {
  hero.style.backgroundImage = `url(${images[i]})`;
  i++;
  if (i == images.length) {
    i = 0;
  }
}, 2000);
let searchBtn = document.getElementById("searchBtn");
let loginBtn = document.getElementById("loginBtn");
let searchOverlay = document.getElementById("searchOverlay");
let loginOverlay = document.getElementById("loginOverlay");
let closeSearch = document.getElementById("closeSearch");
let closeLogin = document.getElementById("closeLogin");
searchBtn.onclick = () => {
  searchOverlay.classList.add("active");
};
loginBtn.onclick = () => {
  loginOverlay.classList.add("active");
};
closeSearch.onclick = () => {
  searchOverlay.classList.remove("active");
};
closeLogin.onclick = () => {
  loginOverlay.classList.remove("active");
};
searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.remove("active");
  }
});
loginOverlay.addEventListener("click", (e) => {
  if (e.target === loginOverlay) {
    loginOverlay.classList.remove("active");
  }
});
let cartBtn = document.querySelector(".fa-bag-shopping");
let cartOverlay = document.getElementById("cartOverlay");
let closeCart = document.getElementById("closeCart");
cartBtn.onclick = () => {
  cartOverlay.classList.add("active");
};
closeCart.onclick = () => {
  cartOverlay.classList.remove("active");
};
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});
let currentPosition = 0;
const track = document.getElementById("sliderTrack");
const cards = document.querySelectorAll(".x-product-card-44");
const totalCards = cards.length;
const visibleCards = 3;
function moveSlide(direction) {
  const cardWidth = cards[0].offsetWidth + 20;
  const maxScroll = (totalCards - visibleCards) * cardWidth;
  currentPosition += direction * -cardWidth;
  if (currentPosition > 0) currentPosition = 0;
  if (Math.abs(currentPosition) > maxScroll) currentPosition = -maxScroll;
  track.style.transform = `translateX(${currentPosition}px)`;
}
let v_z7_currentIndex = 0;
const v_z7_slides = document.querySelectorAll(".v-z7-slide");
const v_z7_dots = document.querySelectorAll(".v-z7-dot");
function v_z7_showSlide(index) {
  v_z7_slides.forEach((s) => s.classList.remove("v-z7-active"));
  v_z7_dots.forEach((d) => d.classList.remove("v-z7-dot-active"));
  v_z7_slides[index].classList.add("v-z7-active");
  v_z7_dots[index].classList.add("v-z7-dot-active");
  v_z7_currentIndex = index;
}
function v_z7_goToSlide(index) {
  v_z7_showSlide(index);
  clearInterval(v_z7_autoPlay);
  v_z7_autoPlay = setInterval(v_z7_nextSlide, 5000);
}
function v_z7_nextSlide() {
  v_z7_currentIndex = (v_z7_currentIndex + 1) % v_z7_slides.length;
  v_z7_showSlide(v_z7_currentIndex);
}
let v_z7_autoPlay = setInterval(v_z7_nextSlide, 5000);
