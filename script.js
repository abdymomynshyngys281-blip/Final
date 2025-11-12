// === jQuery эффект появления карточек ===
$(document).ready(function () {
  $(window).on("scroll", function () {
    $(".card").each(function () {
      let cardTop = $(this).offset().top;
      let scrollPos = $(window).scrollTop() + $(window).height();

      if (scrollPos > cardTop + 100) {
        $(this).addClass("animate__animated animate__fadeInUp");
      }
    });
  });
});

// === Dark/Light Mode Toggle ===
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

// === API Погоды ===
async function getWeather() {
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=51.1694&longitude=71.4491&current_weather=true');
    const data = await response.json();
    const temp = Math.round(data.current_weather.temperature);
    const weatherText = `Сегодня в Астане ${temp}°C — отличный день поужинать у нас!`;
    document.getElementById('weatherInfo').textContent = weatherText;
  } catch (error) {
    document.getElementById('weatherInfo').textContent = 'Не удалось загрузить погоду 😔';
  }
}
getWeather();
