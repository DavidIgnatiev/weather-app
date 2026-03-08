import { formatDate } from "./utils.js";

const currentCity =  document.querySelector(".currentCity");
const currentTemp = document.querySelector(".currentTemp");
const currentFeelsLike =  document.querySelector(".currentFeelsLike");
const currentDesc = document.querySelector(".currentDesc");
const currentIcon = document.querySelector(".currentIcon");
const humidity = document.querySelector(".humidity");
const speedWind = document.querySelector(".speedWind");
const pressure = document.querySelector(".pressure"); 

export async function renderCurrentWeather(data) {
    currentCity.innerHTML = "City: " + data.name;
    currentTemp.innerHTML = "Temperature: " + data.main["temp"];
    currentFeelsLike.innerHTML = "Feels like " + data.main["feels_like"];
    currentDesc.innerHTML = data.weather[0].description;
    currentIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    humidity.innerHTML = "Humidity: " + data.main.humidity;
    speedWind.innerHTML = "Wind, speed: " + data.wind.speed + "m/h";
    pressure.innerHTML = "Pressure: " + data.main.pressure;
}


export async function renderForecastData(data) {
    const predictionBlock = document.getElementById("predictionBlock");
    predictionBlock.innerHTML = data.map(item => {
        return `
            <div class="forecastCard"> 
                <p>${formatDate(item.dt)}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                <p>Min: ${item.main.temp_min}°C</p>
                <p>Max: ${item.main.temp_max}°C</p>
            </div>
        `;
    }).join("");

}

