// src/services/weatherService.js
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY; // 👈 from .env
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const weatherService = {
  getWeatherByCity: async (city, units = "metric") => {
    const res = await fetch(
      `${BASE_URL}/weather?q=${city}&units=${units}&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error("Failed to fetch weather");
    return res.json();
  },

  getForecast: async (city, units = "metric") => {
    const res = await fetch(
      `${BASE_URL}/forecast?q=${city}&units=${units}&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error("Failed to fetch forecast");
    return res.json();
  },
};
