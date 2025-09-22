const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  // Get weather by city name
  async getWeatherByCity(city, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${units}`
      );
      if (!response.ok) {
        throw new Error('City not found');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch weather: ${error.message}`);
    }
  },

  // Get weather by coordinates
  async getWeatherByCoords(lat, lon, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
      );
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch weather: ${error.message}`);
    }
  },

  // Get 5-day forecast
  async getForecast(city, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${units}`
      );
      if (!response.ok) {
        throw new Error('Forecast not available');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to fetch forecast: ${error.message}`);
    }
  }
};