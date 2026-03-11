import { formatDate } from "./utils.js";

const currentCity =  document.querySelector(".currentCity");
const countryFlag = document.querySelector(".countryFlag")
const currentTemp = document.querySelector(".currentTemp");
const currentFeelsLike =  document.querySelector(".currentFeelsLike");
const currentDesc = document.querySelector(".currentDesc");
const currentIcon = document.querySelector(".currentIcon");
const humidity = document.querySelector(".humidity");
const speedWind = document.querySelector(".speedWind");
const pressure = document.querySelector(".pressure"); 

export async function renderCurrentWeather(data, isCelsius = true) {
    currentCity.innerHTML = data.name;
    countryFlag.src = `https://flagcdn.com/24x18/${data.sys.country.toLowerCase()}.png`;

    let temp = isCelsius ? Math.round(data.main.temp) : Math.round(data.main.temp * 9/5 + 32)
    currentTemp.innerHTML = `${temp}${isCelsius ? "°C" : "°F"}`;

    currentFeelsLike.innerHTML = "Feels like " + data.main["feels_like"];
    currentDesc.innerHTML = data.weather[0].description;
    currentIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    humidity.innerHTML = "Humidity: " + data.main.humidity;
    speedWind.innerHTML = "Wind, speed: " + data.wind.speed + "m/h";
    pressure.innerHTML = "Pressure: " + data.main.pressure;
}


export async function renderForecastData(data, isCelsius = true) {
    const predictionBlock = document.getElementById("predictionBlock");
    predictionBlock.innerHTML = data.map((item, index) => {
        const min = isCelsius ? Math.round(item.main.temp_min) : Math.round(item.main.temp_min * 9/5 + 32);
        const max = isCelsius ? Math.round(item.main.temp_max) : Math.round(item.main.temp_max * 9/5 + 32);
        const unit = isCelsius ? "°C" : "°F";

        return `
            <div class="forecastCard" style="animation-delay: ${index * 0.1}s"> 
                <p>${formatDate(item.dt)}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                <p>Min: ${min}${unit}</p>
                <p>Max: ${max}${unit}</p>
            </div>
        `;
    }).join("")
}

