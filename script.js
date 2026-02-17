/* ===== SLIDER NUEVO ===== */

document.addEventListener('DOMContentLoaded', () => {

const slides = document.querySelectorAll('.hero-slide');
const slider = document.getElementById('slider');
const dotsContainer = document.querySelector('.dots');

if (!slider) return; // Evita errores si el slider no existe en la página actual

let index = 0;
let interval;

// Crear dots
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', (e) => {
    e.stopPropagation();
    goTo(i);
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goTo(i) {
  slides[index].classList.remove('active');
  dots[index].classList.remove('active');

  index = i;

  slides[index].classList.add('active');
  dots[index].classList.add('active');

  resetAuto();
}

function next() {
  goTo((index + 1) % slides.length);
}

function prev() {
  goTo((index - 1 + slides.length) % slides.length);
}

// Flechas (🔥 FIX CLAVE)
document.querySelector('.next').addEventListener('click', (e) => {
  e.stopPropagation();
  next();
});

document.querySelector('.prev').addEventListener('click', (e) => {
  e.stopPropagation();
  prev();
});

// Click en el slide (derecha / izquierda)
slider.addEventListener('click', (e) => {
  // evita clicks en texto o imagen
  if (e.target.closest('.content, img, button')) return;

  const mid = window.innerWidth / 2;
  e.clientX > mid ? next() : prev();
});

// Autoplay
function startAuto() {
  interval = setInterval(next, 5000);
}

function resetAuto() {
  clearInterval(interval);
  startAuto();
}

startAuto();

});

/* ===== SLIDER NUEVO FIN ===== */

/* ===== GALERÍA PORTAFOLIO (LIGHTBOX) ===== */
document.addEventListener('DOMContentLoaded', () => {
   const galleryThumbs = document.querySelectorAll('.gallery-thumb');
   const modal = document.getElementById('gallery-modal');
   
   // Si no hay galería en esta página, no ejecutar
   if (!modal || galleryThumbs.length === 0) return;

   const modalImg = document.getElementById('modal-img');
   const modalDesc = document.getElementById('modal-desc');
   const closeBtn = document.querySelector('.modal-close');
   const prevBtn = document.querySelector('.modal-nav.prev');
   const nextBtn = document.querySelector('.modal-nav.next');

   let currentIndex = 0;
   const images = [];

   // Cargar datos de las miniaturas
   galleryThumbs.forEach((thumb, index) => {
       const img = thumb.querySelector('img');
       images.push({
           src: thumb.dataset.full || img.src,
           desc: thumb.dataset.desc || img.alt
       });

       thumb.addEventListener('click', () => {
           currentIndex = index;
           updateModal();
           modal.classList.add('active');
       });
   });

   // Funciones del Modal
   function updateModal() {
       modalImg.src = images[currentIndex].src;
       modalDesc.textContent = images[currentIndex].desc;
   }

   closeBtn.addEventListener('click', () => {
       modal.classList.remove('active');
   });

   // Cerrar al hacer clic fuera de la imagen
   modal.addEventListener('click', (e) => {
       if (e.target === modal) modal.classList.remove('active');
   });

   prevBtn.addEventListener('click', (e) => {
       e.stopPropagation();
       currentIndex = (currentIndex - 1 + images.length) % images.length;
       updateModal();
   });

   nextBtn.addEventListener('click', (e) => {
       e.stopPropagation();
       currentIndex = (currentIndex + 1) % images.length;
       updateModal();
   });
});

/* ===== SLIDER CAJAS INDEX ===== */
document.addEventListener('DOMContentLoaded', () => {
   const boxes = [
       {
           id: 'box-fotografia',
           images: [
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (10).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (11).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (12).png'
           ]
       },
       {
           id: 'box-digital',
           images: [
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (3).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (5) (1).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (5).png'
           ]
       },
       {
           id: 'box-publicidad',
           images: [
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (8).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM (9).png',
               'IMG/WhatsApp Image 2026-01-23 at 9.03.27 PM.png'
           ]
       }
   ];

   boxes.forEach(boxData => {
       const box = document.getElementById(boxData.id);
       if (!box) return;
       const img = box.querySelector('img');
       let i = 0;
       setInterval(() => {
           i = (i + 1) % boxData.images.length;
           img.src = boxData.images[i];
       }, 3000); // Cambia cada 3 segundos
   });
});
