import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Home as HomeIcon, Map as MapIcon, Key, Mail, User, Phone, MessageSquare, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { properties } = useAppContext();
  const featuredProperties = properties.filter(p => p.featured).slice(0, 3);

  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchPrice, setSearchPrice] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.append('city', searchCity);
    if (searchType) params.append('type', searchType);
    if (searchPrice) params.append('maxPrice', searchPrice);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-blue-900 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Find Your Apna Gar
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 mb-10"
          >
            Discover houses, plots, and rental properties in top locations.
          </motion.p>

          {/* Search Bar */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch} 
            className="bg-white p-4 rounded-lg shadow-lg flex flex-col md:flex-row gap-4"
          >
            <div className="flex-1">
              <input 
                type="text" 
                placeholder="Islamabad, Rawalpindi" 
                className="w-full px-4 py-3 rounded-md border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>
            <div className="flex-1">
              <select 
                className="w-full px-4 py-3 rounded-md border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="">All Types</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Rent">Rent</option>
              </select>
            </div>
            <div className="flex-1">
              <input 
                type="number" 
                placeholder="Max Price (Rs)" 
                className="w-full px-4 py-3 rounded-md border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchPrice}
                onChange={(e) => setSearchPrice(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Search className="h-5 w-5" />
              Search
            </button>
          </motion.form>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            onClick={() => navigate('/listings?type=House')}
            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer text-center group"
          >
            <div className="bg-blue-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
              <HomeIcon className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Houses</h3>
            <p className="text-gray-500">Find your perfect family home.</p>
          </div>
          <div 
            onClick={() => navigate('/listings?type=Plot')}
            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer text-center group"
          >
            <div className="bg-green-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <MapIcon className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Plots</h3>
            <p className="text-gray-500">Invest in residential and commercial land.</p>
          </div>
          <div 
            onClick={() => navigate('/listings?type=Rent')}
            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer text-center group"
          >
            <div className="bg-purple-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-100 transition-colors">
              <Key className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">For Rent</h3>
            <p className="text-gray-500">Apartments, houses, and offices for rent.</p>
          </div>
        </div>
      </div>

      {/* Buy/Sell Banner */}
      <div className="bg-[#005b9f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-2">Looking to Buy or Sell a Property?</h2>
            <p className="text-blue-100 text-lg">Join Apna Ghar today and connect with thousands of buyers and sellers across Pakistan.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/login')} className="bg-white text-[#005b9f] px-6 py-3 rounded-md font-bold hover:bg-gray-100 transition-colors">
              List Your Property
            </button>
            <button onClick={() => navigate('/listings')} className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md font-bold hover:bg-white hover:text-[#005b9f] transition-colors">
              Browse Listings
            </button>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Properties</h2>
              <p className="text-gray-500">Handpicked premium listings for you.</p>
            </div>
            <button 
              onClick={() => navigate('/listings')}
              className="text-blue-600 font-medium hover:text-blue-800 hidden sm:block"
            >
              View All &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <div 
                key={property.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group"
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
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{property.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-gray-400" /> {property.location}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bed className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bath className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bathrooms} Baths</span>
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
        </div>
      </div>
      {/* Latest Listings */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Listings</h2>
              <p className="text-gray-500">Fresh properties just added to the market.</p>
            </div>
            <button 
              onClick={() => navigate('/listings')}
              className="text-blue-600 font-medium hover:text-blue-800 hidden sm:block"
            >
              View All &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.slice(-3).reverse().map(property => (
              <div 
                key={property.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group"
                onClick={() => navigate(`/property/${property.id}`)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={property.images[0]} 
                    alt={property.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    New
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-bold px-3 py-1 rounded-lg shadow-sm">
                    Rs {property.price.toLocaleString()}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{property.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-gray-400" /> {property.location}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bed className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bath className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">{property.bathrooms} Baths</span>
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
        </div>
      </div>
    </div>
  );
};
