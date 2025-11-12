// ========== MENU PAGE INTERACTIVITY ==========

$(document).ready(function () {
  // 🌙 Load Theme from Local Storage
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

  // 💚 Favorites System using Local Storage
  const favoriteButtons = document.querySelectorAll('.favorite-btn');
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

  // При загрузке восстанавливаем состояние
  favoriteButtons.forEach((btn) => {
    const itemName = btn.closest('.menu-item').getAttribute('data-name');
    if (favorites.includes(itemName)) {
      btn.classList.add('active');
      btn.textContent = '♥ Favorited';
    }
  });

  // Добавление/удаление избранного
  favoriteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemName = btn.closest('.menu-item').getAttribute('data-name');
      if (favorites.includes(itemName)) {
        favorites = favorites.filter((i) => i !== itemName);
        btn.classList.remove('active');
        btn.textContent = '♡ Add to Favorites';
      } else {
        favorites.push(itemName);
        btn.classList.add('active');
        btn.textContent = '♥ Favorited';
      }
      localStorage.setItem('favorites', JSON.stringify(favorites));
    });
  });

  // Фильтрация категорий
  $(".filter-btn").click(function () {
    const category = $(this).attr("data-category");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".menu-item").fadeOut(0).fadeIn(500);
    } else {
      $(".menu-item").fadeOut(200);
      $(".menu-item[data-category='" + category + "']").fadeIn(500);
    }
  });

  // Анимация появления карточек
  $(".menu-item").css("opacity", 0);
  $(".menu-item").each(function (index) {
    $(this).delay(150 * index).animate({ opacity: 1, marginTop: "0px" }, 600);
  });
});
