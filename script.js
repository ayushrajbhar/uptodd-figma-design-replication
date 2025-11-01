const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('nav-open');
});

document.addEventListener('click', (e) => {
  const isClickInside = mainNav.contains(e.target) || navToggle.contains(e.target);
  if (!isClickInside && mainNav.classList.contains('nav-open')) {
    mainNav.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});
document.querySelectorAll('#mainNav a').forEach(a => {
  a.addEventListener('click', () => {
    if (mainNav.classList.contains('nav-open')) {
      mainNav.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// --- Carousel (3 visible) ---
const slidesContainer = document.querySelector('.slides');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;
const slidesToShow = 3;
let totalSlides = slides.length;
let slideWidth = 0;
let autoSlideInterval = null;

function calculateSizes() {
  // Recalculate slide width including horizontal margins
  if (!slides[0]) return;
  const s = slides[0];
  const rect = s.getBoundingClientRect();
  const style = getComputedStyle(s);
  const marginLeft = parseFloat(style.marginLeft) || 0;
  const marginRight = parseFloat(style.marginRight) || 0;
  slideWidth = rect.width + marginLeft + marginRight;
  totalSlides = slides.length;
}

function showSlide() {
  if (index > totalSlides - slidesToShow) index = 0;
  if (index < 0) index = totalSlides - slidesToShow;
  const distance = index * slideWidth;
  slidesContainer.style.transform = `translateX(-${distance}px)`;
}

nextBtn.addEventListener('click', () => {
  if (index < totalSlides - slidesToShow) index++;
  else index = 0;
  showSlide();
  resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
  if (index > 0) index--;
  else index = totalSlides - slidesToShow;
  showSlide();
  resetAutoSlide();
});

function autoSlideStart() {
  stopAutoSlide();
  autoSlideInterval = setInterval(() => {
    if (index < totalSlides - slidesToShow) index++;
    else index = 0;
    showSlide();
  }, 4000);
}
function stopAutoSlide() {
  if (autoSlideInterval) clearInterval(autoSlideInterval);
}
function resetAutoSlide() {
  stopAutoSlide();
  autoSlideStart();
}

window.addEventListener('resize', () => {
  calculateSizes();
  showSlide();
});

calculateSizes();
showSlide();
autoSlideStart();
