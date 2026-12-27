const info = document.getElementById("weatherInfo");

// WMO weather codes: https://open-meteo.com/en/docs
const conditions = {
    0: "☀️ Clear sky", 1: "🌤️ Mostly clear", 2: "⛅ Partly cloudy", 3: "☁️ Overcast",
    45: "🌫️ Fog", 48: "🌫️ Freezing fog",
    51: "🌦️ Light drizzle", 53: "🌦️ Drizzle", 55: "🌦️ Heavy drizzle",
    56: "🌧️ Light freezing drizzle", 57: "🌧️ Freezing drizzle",
    61: "🌧️ Light rain", 63: "🌧️ Rain", 65: "🌧️ Heavy rain",
    66: "🌧️ Light freezing rain", 67: "🌧️ Freezing rain",
    71: "🌨️ Light snow", 73: "🌨️ Snow", 75: "❄️ Heavy snow", 77: "🌨️ Snow grains",
    80: "🌦️ Light showers", 81: "🌧️ Showers", 82: "🌧️ Violent showers",
    85: "🌨️ Light snow showers", 86: "❄️ Heavy snow showers",
    95: "⛈️ Thunderstorm", 96: "⛈️ Thunderstorm with hail", 99: "⛈️ Thunderstorm with heavy hail",
};

// textContent, not innerHTML: place names come from outside.
function show(...lines) {
    info.replaceChildren(...lines.map(([text, className = ""]) => {
        const line = document.createElement("p");
        line.textContent = text;
        line.className = className;
        return line;
    }));
}

async function getJson(url, params) {
    const response = await fetch(`${url}?${new URLSearchParams(params)}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

let latestSearch = 0;

async function getWeather(city) {
    const search = ++latestSearch; // a slow answer must not replace a newer one
    show(["Loading..."]);
    try {
        const { results } = await getJson("https://geocoding-api.open-meteo.com/v1/search", { name: city, count: 1 });
        if (search !== latestSearch) return;
        if (!results) return show([`No place found for "${city}".`, "error"]);

        const { name, admin1, country, latitude, longitude } = results[0];
        const { current } = await getJson("https://api.open-meteo.com/v1/forecast", {
            latitude, longitude, current: "temperature_2m,apparent_temperature,weather_code",
        });
        if (search !== latestSearch) return;
        show(
            [[name, admin1, country].filter(Boolean).join(", ")],
            [conditions[current.weather_code] ?? "Unknown conditions", "condition"],
            [`Temperature: ${current.temperature_2m}°C`],
            [`Feels like: ${current.apparent_temperature}°C`],
        );
    } catch (error) {
        console.error(error);
        if (search === latestSearch) show(["Could not reach the weather service. Try again in a moment.", "error"]);
    }
}

document.getElementById("searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const city = document.getElementById("cityInput").value.trim();
    if (city) getWeather(city);
});
