// === Theme Toggle ===
const toggleBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  toggleBtn.textContent = "🌞";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  let theme = "light";
  if (document.body.classList.contains("dark-mode")) {
    theme = "dark";
    toggleBtn.textContent = "🌞";
  } else {
    toggleBtn.textContent = "🌙";
  }
  localStorage.setItem("theme", theme);
});

// === Weather API ===
const apiKey = "f0d9de37cebc4f4f89da746ec2b54a15";
const weatherElement = document.getElementById("weatherInfo");

fetch(`https://api.openweathermap.org/data/2.5/weather?q=Astana&appid=${apiKey}&units=metric&lang=en`)
  .then(response => response.json())
  .then(data => {
    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    weatherElement.textContent = `Today in Astana: ${temp}°C — ${desc}, a perfect day to dine with us!`;
  })
  .catch(() => {
    weatherElement.textContent = "Unable to load weather information.";
  });

// === Form Validation & Modal ===
$(document).ready(function () {
  $("#reservationForm").submit(function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const phone = $("#phone").val().trim();
    const date = $("#date").val();
    const time = $("#time").val();
    const guests = $("#guests").val();

    if (!name || !phone || !date || !time || guests < 1) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    $("#reservationForm")[0].reset();
    $("#confirmModal").modal("show");
  });
});
