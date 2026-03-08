export function formatDate(timestamp) {
    const date = new Date(timestamp * 1000); 
    return Intl.DateTimeFormat("en", {
        weekday: 'short', 
        month: 'long', 
        day: 'numeric' 
    }).format(date);
}

export function filterForecast(data) {
    return data.list.filter(item => item.dt_txt.includes("12:00:00"));
}

