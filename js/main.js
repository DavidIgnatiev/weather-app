import { getCurrentWeather, getForecast } from "./api.js";
import { renderCurrentWeather, renderForecastData } from "./ui.js";
import { formatDate, filterForecast } from "./utils.js";


const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

async function loadWeather(city) {
    const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
    ]);

    console.log(filterForecast(forecastData));
    await renderForecastData(filterForecast(forecastData));
    await renderCurrentWeather(weatherData);
}

loadWeather("London");

searchBtn.addEventListener("click", () => {
    loadWeather(searchInput.value);
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loadWeather(searchInput.value);
});



