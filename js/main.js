import { getCurrentWeather, getForecast } from "./api.js";
import { renderCurrentWeather, renderForecastData } from "./ui.js";
import { formatDate, filterForecast } from "./utils.js";


const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let isCelsius = true;
let currentWeatherData = null;
let currentForecastData = null;

async function loadWeather(city) {
    document.getElementById("loader").style.display = "block";
    try {
        const [weatherData, forecastData] = await Promise.all([
            getCurrentWeather(city),
            getForecast(city)
        ]);
        currentWeatherData = weatherData;
        currentForecastData = filterForecast(forecastData);
        renderForecastData(currentForecastData, isCelsius);
        renderCurrentWeather(weatherData, isCelsius);
    localStorage.setItem("lastCity", city);
    document.getElementById("errorMsg").innerHTML = ""; 
    document.getElementById("loader").style.display = "none";

    } catch (e) {
        document.getElementById("loader").style.display = "none";
        document.getElementById("errorMsg").innerHTML = e.message;
    }
}


const lastCity = localStorage.getItem("lastCity") || "London";
loadWeather(lastCity)

searchBtn.addEventListener("click", () => {
    loadWeather(searchInput.value);
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loadWeather(searchInput.value);
});




document.getElementById("unitBtn").addEventListener("click", () => {
    isCelsius = !isCelsius;
    document.getElementById("unitBtn").innerHTML = isCelsius ? "°F" : "°C";
    if (currentWeatherData) renderCurrentWeather(currentWeatherData, isCelsius);
    if (currentWeatherData) renderCurrentWeather(currentWeatherData, isCelsius);
    if (currentForecastData) renderForecastData(currentForecastData, isCelsius);
});

