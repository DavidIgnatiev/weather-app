export async function getCurrentWeather(city) {
    let result = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=912282ab4fca5162211db4d3e5585f31&units=metric&lang=en`);
    if (!result.ok) {
        throw new Error("City not found");
    }
    return result.json();
}

export async function getForecast(city) {
    let result = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=912282ab4fca5162211db4d3e5585f31&units=metric&lang=en`);
    if (!result.ok) {
        throw new Error("City not found");
    }
    return result.json();
}

