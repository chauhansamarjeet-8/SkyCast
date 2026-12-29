# SkyCast – Weather Forecast Website

A responsive weather website built with HTML, CSS, and vanilla JavaScript.

## Features
- Search for a city and fetch current weather.
- Display temperature, feels-like temperature, humidity, wind, and weather icon.
- Display a 5-day forecast.
- Uses `fetch()` with `async/await` and `Promise.all()`.
- Input validation, loading feedback, and error handling.
- Dynamically creates forecast cards in the DOM.

## Setup
1. Create a free account at https://openweathermap.org/api.
2. Generate an API key.
3. Open `script.js` and replace `YOUR_OPENWEATHER_API_KEY` with your key.
4. Open `index.html` using VS Code Live Server.

## Notes
- The app uses OpenWeatherMap Current Weather and 5 Day / 3 Hour Forecast endpoints.
- Forecast cards use the 12:00 forecast entry for each day.
- API keys placed in frontend JavaScript are visible to visitors. For production, proxy API requests through a backend.
