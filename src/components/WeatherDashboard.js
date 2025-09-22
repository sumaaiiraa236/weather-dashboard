import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Thermometer, 
  Sun, 
  Moon, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  Zap, 
  Navigation, 
  Heart, 
  X, 
  Star, 
  Eye, 
  Sunrise, 
  Sunset, 
  Calendar, 
  Droplets,
  Wind,
  Gauge
} from 'lucide-react';


import SearchBar from './Search';
import WeatherCard from './WeatherCard';
import ForecastCard from './ForecastCard';
import FavoritesList from './FavoritesList';
import { fetchWeather } from './weatherService';

import { formatDate, formatTime, convertTemp } from '../utils/helpers';

const WeatherDashboard = () => { // State management
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('metric');
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  // OpenWeather API configuration
  const API_KEY = '6c80c59a853895a44d8cc8998d9ad969';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5';

  // Mock data with cute weather descriptions
  const mockWeatherData = {
    name: 'Tokyo',
    main: {
      temp: 22,
      feels_like: 24,
      humidity: 65,
      pressure: 1013,
      temp_min: 18,
      temp_max: 26
    },
    weather: [
      {
        main: 'Clear',
        description: 'beautifully sunny',
        icon: '01d'
      }
    ],
    wind: {
      speed: 3.5,
      deg: 230
    },
    visibility: 10000,
    sys: {
      country: 'JP',
      sunrise: 1640925600,
      sunset: 1640961600
    },
    coord: {
      lat: 35.6762,
      lon: 139.6503
    }
  };

  const mockForecastData = {
    list: [
      { 
        dt: Date.now() / 1000, 
        main: { temp_max: 25, temp_min: 18, humidity: 60 }, 
        weather: [{ main: 'Clear', description: 'sunny & bright', icon: '01d' }],
        wind: { speed: 3.2 }
      },
      { 
        dt: Date.now() / 1000 + 86400, 
        main: { temp_max: 23, temp_min: 16, humidity: 70 }, 
        weather: [{ main: 'Clouds', description: 'partly cloudy', icon: '02d' }],
        wind: { speed: 2.8 }
      },
      { 
        dt: Date.now() / 1000 + 172800, 
        main: { temp_max: 20, temp_min: 14, humidity: 85 }, 
        weather: [{ main: 'Rain', description: 'gentle showers', icon: '10d' }],
        wind: { speed: 4.1 }
      },
      { 
        dt: Date.now() / 1000 + 259200, 
        main: { temp_max: 24, temp_min: 17, humidity: 55 }, 
        weather: [{ main: 'Clear', description: 'perfect weather', icon: '01d' }],
        wind: { speed: 3.0 }
      },
      { 
        dt: Date.now() / 1000 + 345600, 
        main: { temp_max: 26, temp_min: 19, humidity: 45 }, 
        weather: [{ main: 'Clear', description: 'lovely & warm', icon: '01d' }],
        wind: { speed: 2.5 }
      }
    ]
  };

  // Load favorites and default weather
  useEffect(() => {
    const savedFavorites = ['Paris', 'Seoul', 'London'];
    setFavorites(savedFavorites);
    setWeather(mockWeatherData);
    setForecast(mockForecastData);
  }, []);

  // Cute weather emoji mapping
  const getWeatherEmoji = (weatherMain) => {
    switch (weatherMain) {
      case 'Clear': return '☀️';
      case 'Clouds': return '⛅';
      case 'Rain': return '🌧️';
      case 'Snow': return '❄️';
      case 'Thunderstorm': return '⛈️';
      default: return '☀️';
    }
  };

  // Weather icon with cute styling
  const getWeatherIcon = (weatherMain, size = 'w-12 h-12') => {
    const baseClasses = `${size} drop-shadow-lg transform hover:scale-110 transition-all duration-300`;
    switch (weatherMain) {
      case 'Clear': return (
        <div className={`${baseClasses} text-yellow-400 animate-pulse`}>
          <Sun className={size} />
        </div>
      );
      case 'Clouds': return (
        <div className={`${baseClasses} text-gray-400`}>
          <Cloud className={size} />
        </div>
      );
      case 'Rain': return (
        <div className={`${baseClasses} text-blue-400 animate-bounce`}>
          <CloudRain className={size} />
        </div>
      );
      case 'Snow': return (
        <div className={`${baseClasses} text-blue-200`}>
          <CloudSnow className={size} />
        </div>
      );
      case 'Thunderstorm': return (
        <div className={`${baseClasses} text-purple-400`}>
          <Zap className={size} />
        </div>
      );
      default: return (
        <div className={`${baseClasses} text-yellow-400`}>
          <Sun className={size} />
        </div>
      );
    }
  };

  // Temperature conversion
  const convertTemp = (temp) => {
    return unit === 'metric' ? Math.round(temp) : Math.round((temp * 9/5) + 32);
  };

  const getTempUnit = () => unit === 'metric' ? '°C' : '°F';

  // Search weather function
  const searchWeather = async (searchCity = city) => {
    if (!searchCity.trim()) return;

    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const weatherData = { ...mockWeatherData, name: searchCity };
      setWeather(weatherData);
      setForecast(mockForecastData);
      setCity('');
    } catch (err) {
      setError(`Oops! Couldn't find weather for "${searchCity}". Try another city! 😊`);
    } finally {
      setLoading(false);
    }
  };

  // Geolocation function
  const getCurrentLocation = () => {
    setLocationLoading(true);
    setError('');

    if (!navigator.geolocation) {
      setError('Your browser doesn\'t support location services 🥺');
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const locationWeather = { ...mockWeatherData, name: 'Your Location 📍' };
          setWeather(locationWeather);
          setForecast(mockForecastData);
        } catch (err) {
          setError('Couldn\'t get your location weather 😔');
        } finally {
          setLocationLoading(false);
        }
      },
      (err) => {
        setError('Please allow location access to see local weather! 🌟');
        setLocationLoading(false);
        searchWeather('Tokyo');
      }
    );
  };

  // Favorites management
  const addToFavorites = () => {
    if (weather && !favorites.includes(weather.name)) {
      const newFavorites = [...favorites, weather.name];
      setFavorites(newFavorites);
    }
  };

  const removeFromFavorites = (cityName) => {
    const newFavorites = favorites.filter(fav => fav !== cityName);
    setFavorites(newFavorites);
  };

  // Format date
  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Format time
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchWeather();
    }
  };

  const gradientBg = darkMode 
    ? 'min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900'
    : 'min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400';

  return (
    <div className={gradientBg}>
      <div className="max-w-6xl mx-auto p-4 relative">
        {/* Floating cute elements */}
        <div className="absolute top-10 left-10 text-4xl animate-bounce opacity-30">🌸</div>
        <div className="absolute top-20 right-20 text-3xl animate-pulse opacity-30">✨</div>
        <div className="absolute bottom-32 left-16 text-3xl animate-bounce opacity-30 delay-300">🦋</div>

        {/* Header */}
        <div className="text-center mb-8 relative">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl animate-bounce">🌈</span>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent drop-shadow-lg">
                Cutie Weather
              </h1>
              <span className="text-3xl animate-bounce delay-150">☁️</span>
            </div>
          </div>
          <p className="text-white text-lg font-medium drop-shadow-md">
            Your adorable weather companion! 💕
          </p>

          {/* Theme toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute top-0 right-0 p-3 bg-white bg-opacity-20 backdrop-blur-md rounded-full hover:bg-opacity-30 transition-all duration-300 transform hover:scale-110"
          >
            {darkMode ? <Sun className="w-6 h-6 text-yellow-300" /> : <Moon className="w-6 h-6 text-purple-200" />}
          </button>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="flex gap-3 max-w-lg mx-auto mb-6">
            <div className="flex-1 relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl">🔍</div>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for your city..."
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white bg-opacity-90 backdrop-blur-md border-0 shadow-xl focus:shadow-2xl focus:bg-opacity-95 outline-none text-gray-800 placeholder-gray-500 font-medium transition-all duration-300"
              />
            </div>
            <button
              onClick={() => searchWeather()}
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Searching...</span>
                </div>
              ) : (
                <span>Find Weather! ✨</span>
              )}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={getCurrentLocation}
              disabled={locationLoading}
              className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-90 backdrop-blur-md text-gray-800 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              <Navigation className="w-5 h-5 text-purple-600" />
              {locationLoading ? 'Finding you... 🔍' : 'My Location 📍'}
            </button>

            {/* Temperature Toggle */}
            <div className="flex items-center gap-3 px-6 py-3 bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-lg">
              <span className="font-semibold text-gray-700">°C</span>
              <button
                onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}
                className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                  unit === 'metric' 
                    ? 'bg-gradient-to-r from-pink-400 to-purple-500' 
                    : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                }`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-300 ${
                  unit === 'metric' ? 'translate-x-1' : 'translate-x-7'
                }`} />
              </button>
              <span className="font-semibold text-gray-700">°F</span>
            </div>

            {weather && (
              <button
                onClick={addToFavorites}
                disabled={favorites.includes(weather.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl shadow-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  favorites.includes(weather.name)
                    ? 'bg-gradient-to-r from-red-400 to-pink-500 text-white cursor-not-allowed'
                    : 'bg-white bg-opacity-90 backdrop-blur-md text-gray-800 hover:shadow-xl'
                }`}
              >
                <Heart className={`w-5 h-5 ${favorites.includes(weather.name) ? 'fill-current text-white' : 'text-red-500'}`} />
                {favorites.includes(weather.name) ? 'Loved! 💕' : 'Add to Favorites'}
              </button>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-5 bg-red-100 bg-opacity-90 backdrop-blur-md border-2 border-red-300 text-red-700 rounded-2xl max-w-4xl mx-auto shadow-lg">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <span className="text-2xl">😔</span>
                <p className="font-medium">{error}</p>
              </div>
              <button onClick={() => setError('')} className="text-red-600 hover:text-red-800 transform hover:scale-110 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* API Notice */}
        <div className="mb-6 p-4 bg-yellow-100 bg-opacity-90 backdrop-blur-md border-2 border-yellow-300 text-yellow-800 rounded-2xl max-w-4xl mx-auto shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔑</span>
            <p className="text-sm font-medium">
              <strong>Demo Mode:</strong> Add your OpenWeather API key for real data! This is just a cute preview 🎀
            </p>
          </div>
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-6 mb-8 border border-white border-opacity-30">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-800">
              <Star className="w-6 h-6 text-yellow-500 fill-current" />
              Your Favorite Places 🌟
            </h3>
            <div className="flex flex-wrap gap-3">
              {favorites.map((fav, index) => (
                <div key={index} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl shadow-md border border-pink-200">
                  <button
                    onClick={() => searchWeather(fav)}
                    className="font-medium text-gray-700 hover:text-purple-600 transition-colors"
                  >
                    {fav}
                  </button>
                  <button
                    onClick={() => removeFromFavorites(fav)}
                    className="text-red-400 hover:text-red-600 transition-colors transform hover:scale-110"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Current Weather */}
        {weather && (
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-8 border border-white border-opacity-30 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-3xl opacity-20 animate-spin-slow">⭐</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-20 animate-bounce">🌟</div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-purple-600" />
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    {weather.name} 
                    <span className="text-2xl">{getWeatherEmoji(weather.weather[0].main)}</span>
                  </h2>
                  <p className="text-gray-600 font-medium">{weather.sys?.country}</p>
                </div>
              </div>
              <div className="text-right text-gray-500">
                <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
                <div className="text-xs">{new Date().toLocaleTimeString()}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Main Temperature */}
              <div className="text-center lg:col-span-2">
                <div className="flex justify-center mb-6">
                  {getWeatherIcon(weather.weather[0].main, 'w-24 h-24')}
                </div>
                <div className="text-6xl font-bold text-gray-800 mb-3 drop-shadow-lg">
                  {convertTemp(weather.main.temp)}{getTempUnit()}
                </div>
                <div className="text-xl font-semibold text-purple-600 capitalize mb-2">
                  {weather.weather[0].description} ✨
                </div>
                <div className="text-lg text-gray-600 mb-2">
                  Feels like {convertTemp(weather.main.feels_like)}{getTempUnit()} 🤗
                </div>
                <div className="flex justify-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <span className="text-red-400">↗</span>
                    {convertTemp(weather.main.temp_max)}{getTempUnit()}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-blue-400">↘</span>
                    {convertTemp(weather.main.temp_min)}{getTempUnit()}
                  </span>
                </div>
              </div>

              {/* Weather Details */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-xl">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Droplets className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Humidity</div>
                    <div className="text-xl font-bold text-gray-800">{weather.main.humidity}% 💧</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-3 bg-green-50 rounded-xl">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Wind className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Wind Speed</div>
                    <div className="text-xl font-bold text-gray-800">
                      {unit === 'metric' ? `${weather.wind.speed} m/s` : `${Math.round(weather.wind.speed * 2.237)} mph`} 💨
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-xl">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Gauge className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Pressure</div>
                    <div className="text-xl font-bold text-gray-800">{weather.main.pressure} hPa</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-yellow-50 rounded-xl">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Eye className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Visibility</div>
                    <div className="text-xl font-bold text-gray-800">
                      {unit === 'metric' ? `${(weather.visibility / 1000).toFixed(1)} km` : `${((weather.visibility / 1000) * 0.621371).toFixed(1)} mi`} 👁️
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sunrise & Sunset */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl">
                <Sunrise className="w-8 h-8 text-orange-500" />
                <div>
                  <div className="text-sm text-gray-600 font-medium">Sunrise 🌅</div>
                  <div className="text-xl font-bold text-gray-800">{formatTime(weather.sys.sunrise)}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-xl">
                <Sunset className="w-8 h-8 text-purple-600" />
                <div>
                  <div className="text-sm text-gray-600 font-medium">Sunset 🌇</div>
                  <div className="text-xl font-bold text-gray-800">{formatTime(weather.sys.sunset)}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5-Day Forecast */}
        {forecast && (
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white border-opacity-30 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-3xl opacity-10 animate-pulse">🌈</div>
            
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3 text-gray-800">
              <Calendar className="w-8 h-8 text-pink-500" />
              5-Day Forecast 📅
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {forecast.list.map((day, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-purple-100">
                  <div className="text-lg font-bold mb-3 text-gray-700">
                    {index === 0 ? (
                      <span className="flex items-center justify-center gap-2">
                        Today <span className="text-pink-500">💖</span>
                      </span>
                    ) : (
                      formatDate(day.dt)
                    )}
                  </div>
                  
                  <div className="flex justify-center mb-4 transform hover:scale-110 transition-transform">
                    {getWeatherIcon(day.weather[0].main, 'w-16 h-16')}
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="text-2xl font-bold text-gray-800">
                      {convertTemp(day.main.temp_max)}{getTempUnit()}
                    </div>
                    <div className="text-lg text-gray-500">
                      {convertTemp(day.main.temp_min)}{getTempUnit()}
                    </div>
                  </div>
                  
                  <div className="text-sm font-medium text-purple-600 capitalize mb-3">
                    {day.weather[0].description} ✨
                  </div>
                  
                  <div className="text-xs text-gray-500 space-y-1">
                    <div className="flex items-center justify-center gap-1">
                      <span>💧</span>
                      <span>{day.main.humidity}%</span>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      <span>💨</span>
                      <span>{unit === 'metric' ? `${day.wind.speed} m/s` : `${Math.round(day.wind.speed * 2.237)} mph`}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-white text-opacity-80">
          <p className="font-medium">Made with 💕 for weather lovers everywhere!</p>
          <div className="mt-2 flex justify-center gap-2 text-2xl animate-bounce">
            <span>🌸</span>
            <span>✨</span>
            <span>🦋</span>
            <span>🌈</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default WeatherDashboard;