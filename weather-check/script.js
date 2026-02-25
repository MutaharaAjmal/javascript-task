const apiKey = "7ebaaa9582f4bb9cb605afd0c03971b3";
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

// 5. Window load par display call karein
window.addEventListener("load", () => {
  checkWeather("Gujranwala");
  displayRecentSearches();
});
// 1. Local Storage se purani searches uthana
let recentSearches =
  JSON.parse(localStorage.getItem("recentWeatherSearches")) || [];

async function checkWeather(city) {
  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl),
    ]);

    if (!currentRes.ok) throw new Error("City not found");

    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();

    updateCurrentUI(currentData);
    updateForecastUI(forecastData);

    // Yahan sheher ko save karne ka logic add kiya hai
    saveSearch(currentData.name);
  } catch (error) {
    alert(error.message);
  }
}

// Recent searches ko save karne wala function
function saveSearch(city) {
  let recentSearches =
    JSON.parse(localStorage.getItem("recentWeatherSearches")) || [];

  // Agar city pehle se list mein nahi hai to add karein
  if (!recentSearches.includes(city)) {
    recentSearches.unshift(city); // Shuru mein add karein
    if (recentSearches.length > 5) recentSearches.pop(); // Max 5 sheher rakhen
    localStorage.setItem(
      "recentWeatherSearches",
      JSON.stringify(recentSearches),
    );
    displayRecentSearches();
  }
}

// Recent searches ko screen par dikhane wala function
function displayRecentSearches() {
  const container = document.getElementById("recent-searches-list");
  if (!container) return; // Agar HTML mein div nahi hai to error na aaye

  let recentSearches =
    JSON.parse(localStorage.getItem("recentWeatherSearches")) || [];
  container.innerHTML = "";

  recentSearches.forEach((city) => {
    const span = document.createElement("span");
    span.classList.add("city-tag");
    span.innerText = city;
    span.onclick = () => checkWeather(city); // Click karne par search karega
    container.appendChild(span);
  });
}

function updateCurrentUI(data) {
  document.getElementById("city").innerText = data.name;
  document.getElementById("temp").innerText = Math.round(data.main.temp) + "°";
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  const options = { weekday: "long", day: "numeric", month: "short" };
  document.getElementById("date").innerText = new Date().toLocaleDateString(
    "en-US",
    options,
  );

  // Highlights
  document.getElementById("humidity").innerText = data.main.humidity + "%";
  document.getElementById("wind").innerText = data.wind.speed + " km/h";
  document.getElementById("vis").innerText =
    (data.visibility / 1000).toFixed(1) + " km";
  document.getElementById("feels-like").innerText =
    Math.round(data.main.feels_like) + "°C";
  document.getElementById("pressure").innerText = data.main.pressure + " hPa";
}

function updateForecastUI(data) {
  const container = document.getElementById("hourly-container");
  container.innerHTML = "";

  // Filtering to get one forecast per day (every 8th slot)
  for (let i = 0; i < data.list.length; i += 8) {
    const dayData = data.list[i];
    const date = new Date(dayData.dt_txt).toLocaleDateString("en", {
      weekday: "short",
    });

    const cardHTML = `
                    <div class="forecast-card">
                        <p>${date}</p>
                        <img src="https://openweathermap.org/img/wn/${dayData.weather[0].icon}.png" alt="icon">
                        <p class="f-temp">${Math.round(dayData.main.temp)}°</p>
                    </div>
                `;
    container.innerHTML += cardHTML;
  }
}

searchBtn.addEventListener("click", () => {
  if (cityInput.value) checkWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && cityInput.value) checkWeather(cityInput.value);
});
