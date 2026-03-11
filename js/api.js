import {API_KEY} from "./config.js";

export async function getCurrentWeather(city) {
    let result = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en`);
    if (!result.ok) {
        throw new Error("City not found");
    }
    return result.json();
}

export async function getForecast(city) {
    let result = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=en`);
    if (!result.ok) {
        throw new Error("City not found");
    }
    return result.json();
}

