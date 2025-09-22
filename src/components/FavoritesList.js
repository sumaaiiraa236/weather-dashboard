import React from 'react';
import { Star, X } from 'lucide-react';
import { Search } from 'lucide-react';


const FavoritesList = ({ favorites, onSelectFavorite, onRemoveFavorite }) => {
  if (favorites.length === 0) return null;

  return (
    <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-6 mb-8 border border-white border-opacity-30">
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
                    onClick={() => Search(fav)}
                    className="font-medium text-gray-700 hover:text-purple-600 transition-colors"
                  >
                    {fav}
                  </button>
                  <button
                    onClick={() => onRemoveFavorite(fav)}
                    className="text-red-400 hover:text-red-600 transition-colors transform hover:scale-110"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default FavoritesList;