import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, Phone, Mail, Share2, Heart, MessageCircle, Star, Calculator } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { properties, user, toggleFavorite } = useAppContext();
  const property = properties.find(p => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [showChat, setShowChat] = useState(false);
  
  // Mortgage Calculator State
  const [downPayment, setDownPayment] = useState(property?.price ? property.price * 0.2 : 0);
  const [interestRate, setInterestRate] = useState(12);
  const [loanTerm, setLoanTerm] = useState(20);

  if (!property) {
    return <div className="min-h-screen flex items-center justify-center">Property not found.</div>;
  }

  const isFavorite = user?.favorites.includes(property.id);

  // Calculate Monthly Payment
  const principal = property.price - downPayment;
  const monthlyInterestRate = (interestRate / 100) / 12;
  const numberOfPayments = loanTerm * 12;
  const monthlyPayment = principal > 0 && monthlyInterestRate > 0 
    ? (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{property.type}</span>
              {property.featured && <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded">Featured</span>}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <p className="text-gray-600 flex items-center gap-1">
              <MapPin className="h-5 w-5" /> {property.location}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-3xl font-bold text-blue-600">Rs {property.price.toLocaleString()}</div>
            <div className="flex gap-2">
              <button className="p-2 bg-white border border-gray-200 rounded-full hover:bg-gray-50">
                <Share2 className="h-5 w-5 text-gray-600" />
              </button>
              <button 
                onClick={() => toggleFavorite(property.id)}
                className="p-2 bg-white border border-gray-200 rounded-full hover:bg-gray-50"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-3 h-[400px] md:h-[500px] rounded-xl overflow-hidden">
            <img 
              src={property.images[activeImage]} 
              alt="Main property" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto h-24 md:h-[500px]">
            {property.images.map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`h-full md:h-32 w-32 md:w-full shrink-0 rounded-lg overflow-hidden cursor-pointer border-2 ${activeImage === idx ? 'border-blue-600' : 'border-transparent'}`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Details */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {property.bedrooms && (
                  <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                    <Bed className="h-6 w-6 text-gray-500 mb-2" />
                    <span className="font-semibold">{property.bedrooms} Beds</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                    <Bath className="h-6 w-6 text-gray-500 mb-2" />
                    <span className="font-semibold">{property.bathrooms} Baths</span>
                  </div>
                )}
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                  <Maximize className="h-6 w-6 text-gray-500 mb-2" />
                  <span className="font-semibold">{property.area}</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                  <MapPin className="h-6 w-6 text-gray-500 mb-2" />
                  <span className="font-semibold">{property.city}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Location Map */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
                <iframe 
                  title="Property Location"
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location + ', Pakistan')}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                ></iframe>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Reviews & Ratings</h2>
              {property.reviews.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No reviews yet.</p>
              ) : (
                <div className="space-y-4">
                  {property.reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{review.userName}</span>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mortgage Calculator */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <Calculator className="h-6 w-6 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Mortgage Calculator</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Property Price</label>
                    <div className="px-4 py-2 bg-gray-100 rounded-md font-bold text-gray-900">
                      Rs {property.price.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment (Rs)</label>
                    <input 
                      type="number" 
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                    <input 
                      type="number" 
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Loan Term (Years)</label>
                    <input 
                      type="number" 
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-xl flex flex-col justify-center items-center text-center">
                  <p className="text-gray-600 mb-2">Estimated Monthly Payment</p>
                  <p className="text-4xl font-bold text-blue-600 mb-4">
                    Rs {Math.round(monthlyPayment).toLocaleString()}
                  </p>
                  <div className="w-full border-t border-blue-200 pt-4 mt-2">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Principal Amount:</span>
                      <span className="font-semibold">Rs {principal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Interest:</span>
                      <span className="font-semibold">Rs {Math.round((monthlyPayment * numberOfPayments) - principal).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Agent</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                  {property.agent.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{property.agent.name}</p>
                  <p className="text-sm text-gray-500">EstateHub Verified</p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600">
                  <Phone className="h-5 w-5" /> {property.agent.phone}
                </a>
                <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600">
                  <Mail className="h-5 w-5" /> {property.agent.email}
                </a>
              </div>

              <div className="space-y-3">
                <a 
                  href={`https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white py-3 rounded-md font-medium hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp
                </a>
                <button 
                  onClick={() => setShowChat(!showChat)}
                  className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" /> Chat with Seller
                </button>
                <button className="w-full bg-white border border-blue-600 text-blue-600 py-3 rounded-md font-medium hover:bg-blue-50 transition-colors">
                  Request Callback
                </button>
              </div>

              {/* Payment Methods Info */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-3 font-medium">Supported Payment Methods for Booking:</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">JazzCash</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">EasyPaisa</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">Bank Transfer</span>
                </div>
              </div>
            </div>

            {/* Mock Chat Window */}
            {showChat && (
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
                  <span className="font-medium">Chat with {property.agent.name}</span>
                  <button onClick={() => setShowChat(false)} className="text-white hover:text-gray-200">×</button>
                </div>
                <div className="h-64 p-4 bg-gray-50 flex flex-col justify-end">
                  <p className="text-center text-sm text-gray-500 mb-4">Start of conversation</p>
                  <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[80%] mb-4">
                    <p className="text-sm text-gray-800">Hi! I'm interested in {property.title}. Is it still available?</p>
                  </div>
                </div>
                <div className="p-3 border-t border-gray-200 flex gap-2">
                  <input type="text" placeholder="Type a message..." className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-sm" />
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium">Send</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
