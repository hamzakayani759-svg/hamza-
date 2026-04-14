import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Heart, Plus, MapPin, Bed, Bath, Maximize } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, properties, toggleFavorite } = useAppContext();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold mb-4">Please login to view your dashboard</h2>
        <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-6 py-2 rounded-md">Login</button>
      </div>
    );
  }

  const favoriteProperties = properties.filter(p => user.favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
              <p className="text-gray-500">{user.email} • {user.role === 'admin' ? 'Administrator' : 'User'}</p>
            </div>
          </div>
        </div>

        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Your Favorite Properties</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
            <Plus className="h-4 w-4" /> Add Property
          </button>
        </div>

        {favoriteProperties.length === 0 ? (
          <div className="bg-white p-12 rounded-xl text-center border border-gray-200">
            <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-4">You haven't saved any properties yet.</p>
            <button 
              onClick={() => navigate('/listings')}
              className="text-blue-600 font-medium hover:underline"
            >
              Browse Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProperties.map((property) => (
              <div 
                key={property.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                onClick={() => navigate(`/property/${property.id}`)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={property.images[0]} 
                    alt={property.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {property.type}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-bold px-3 py-1 rounded-lg shadow-sm">
                    Rs {property.price.toLocaleString()}
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(property.id); }}
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-sm z-10"
                  >
                    <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                  </button>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{property.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-gray-400" /> {property.location}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bed className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bedrooms || '-'} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bath className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bathrooms || '-'} Baths</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Maximize className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium truncate">{property.area}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
