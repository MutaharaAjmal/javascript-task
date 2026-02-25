const apiKey = "7ebaaa9582f4bb9cb605afd0c03971b3";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDisplay = document.getElementById("weatherDisplay");
const errorMsg = document.getElementById("errorMsg");

// 1. Search Click Event
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    errorMsg.innerText = "Please enter a city name";
    cityInput.style.borderColor = "red";
  }
});

// 2. Fetch Weather Data
async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
    saveSearch(city);

    errorMsg.innerText = "";
    cityInput.style.borderColor = "";
  } catch (err) {
    errorMsg.innerText = err.message;
    weatherDisplay.style.display = "none";
  }
}

// 3. Display Data on UI
function displayWeather(data) {
  weatherDisplay.style.display = "block";
  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temperature").innerText =
    `${Math.round(data.main.temp)}°C`;
  document.getElementById("desc").innerText = data.weather[0].description;
  document.getElementById("humidity").innerText = data.main.humidity;
  document.getElementById("wind").innerText = data.wind.speed;
}

// 4. Local Storage logic
function saveSearch(city) {
  let searches = JSON.parse(localStorage.getItem("recent")) || [];
  if (!searches.includes(city)) {
    searches.push(city);
    localStorage.setItem("recent", JSON.stringify(searches));
    renderRecent();
  }
}

function renderRecent() {
  const list = document.getElementById("recentList");
  const searches = JSON.parse(localStorage.getItem("recent")) || [];
  list.innerHTML = searches
    .map(
      (city) =>
        `<button class="city-btn" onclick="getWeather('${city}')">${city}</button>`,
    )
    .join("");
}

// Page load par purani searches dikhao
window.onload = renderRecent;
