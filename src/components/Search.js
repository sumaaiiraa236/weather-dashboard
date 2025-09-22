import React from "react";
import { Search, Navigation } from "lucide-react";
import { useWeather } from "../hooks/useWeather"; 

const SearchBar = ({
  city,
  setCity,
  onSearch,
  onGetLocation,
  loading,
  locationLoading,
  darkMode,
}) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className="mb-8">
      {/* Search Bar */}
      <div className="flex gap-3 max-w-lg mx-auto mb-6">
        <div className="flex-1 relative">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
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
          onClick={onSearch}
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
    </div>
  );
};

export default SearchBar;
