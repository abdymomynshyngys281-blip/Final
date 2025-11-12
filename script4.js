// === Тёмный/Светлый режим ===
const toggleBtn = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
  toggleBtn.textContent = '🌞';
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  let theme = 'light';
  if (document.body.classList.contains('dark-mode')) {
    theme = 'dark';
    toggleBtn.textContent = '🌞';
  } else {
    toggleBtn.textContent = '🌙';
  }
  localStorage.setItem('theme', theme);
});

// === Анимации появления галереи ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// === Lightbox ===
$(document).ready(function () {
  $(".gallery-img").click(function () {
    const imgSrc = $(this).attr("src");
    $("#lightboxImage").attr("src", imgSrc);
    $("#lightboxModal").modal("show");
  });
});
