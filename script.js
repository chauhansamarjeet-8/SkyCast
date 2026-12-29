// Get a free API key from https://openweathermap.org/api
const API_KEY = "6cecd2a249df14bd97a959d0a3005434";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherResult = document.getElementById("weatherResult");
const forecastSection = document.getElementById("forecastSection");
const forecastContainer = document.getElementById("forecast");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") getWeather();
});

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  if (!/^[a-zA-Z\s.'-]+$/.test(city)) {
    showError("Please enter a valid city name.");
    return;
  }

  message.textContent = "Loading weather data...";
  weatherResult.classList.add("hidden");
  forecastSection.classList.add("hidden");
  searchBtn.disabled = true;

  try {
    const encodedCity = encodeURIComponent(city);
    const currentURL = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${API_KEY}&units=metric`;
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&appid=${API_KEY}&units=metric`;

    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(currentURL),
      fetch(forecastURL)
    ]);

    if (!currentResponse.ok || !forecastResponse.ok) {
      if (currentResponse.status === 404 || forecastResponse.status === 404) {
        throw new Error("City not found. Check the spelling and try again.");
      }
      if (currentResponse.status === 401 || forecastResponse.status === 401) {
        throw new Error("API key is invalid or not active yet. Check your OpenWeatherMap API key.");
      }
      throw new Error("Unable to fetch weather data. Please try again.");
    }

    const [currentData, forecastData] = await Promise.all([
      currentResponse.json(),
      forecastResponse.json()
    ]);

    displayWeather(currentData);
    displayForecast(forecastData);
    message.textContent = "";
  } catch (error) {
    showError(error.message || "Something went wrong.");
  } finally {
    searchBtn.disabled = false;
  }
}

function displayWeather(data) {
  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} m/s`;

  const icon = data.weather[0].icon;
  const weatherIcon = document.getElementById("weatherIcon");
  weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  weatherIcon.alt = data.weather[0].description;

  weatherResult.classList.remove("hidden");
}

function displayForecast(data) {
  forecastContainer.innerHTML = "";

  // OpenWeatherMap provides 3-hour intervals; use the midday entry per day.
  const dailyForecast = data.list
    .filter(item => item.dt_txt.includes("12:00:00"))
    .slice(0, 5);

  dailyForecast.forEach(day => {
    const date = new Date(day.dt * 1000);
    const card = document.createElement("div");
    card.className = "forecast-card";

    const dayName = document.createElement("h3");
    dayName.textContent = date.toLocaleDateString("en-US", { weekday: "short" });

    const icon = document.createElement("img");
    icon.src = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
    icon.alt = day.weather[0].description;

    const temperature = document.createElement("p");
    temperature.textContent = `${Math.round(day.main.temp)}°C`;

    const description = document.createElement("p");
    description.textContent = day.weather[0].description;

    card.append(dayName, icon, temperature, description);
    forecastContainer.appendChild(card);
  });

  forecastSection.classList.remove("hidden");
}

function showError(error) {
  message.textContent = error;
  weatherResult.classList.add("hidden");
  forecastSection.classList.add("hidden");
}
