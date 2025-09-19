import React from 'react';
import { Star, Wifi, Car, Utensils, Trees, Mountain, Camera, Compass, MapPin } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <>
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://imgur.com/12kcc1j.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
          Welcome to
          <span className="block text-amber-300">Emoyeni Lodge</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 leading-relaxed px-2">
          Experience luxury and tranquility in the heart of Mpumalanga
        </p>
        
        {/* Star Rating */}
        <div className="flex justify-center items-center mb-6 sm:mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-amber-400 fill-current" />
          ))}
          <span className="ml-2 text-sm sm:text-base lg:text-lg">5-Star Luxury Lodge</span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-10">
          <div className="flex items-center gap-1 sm:gap-2">
            <Wifi className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            <span className="text-sm sm:text-base">Free WiFi</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Car className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            <span className="text-sm sm:text-base">Free Parking</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            <span className="text-sm sm:text-base">Fine Dining</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Trees className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            <span className="text-sm sm:text-base">Nature Reserve</span>
          </div>
        </div>

        <button 
          onClick={onBookNow}
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Book Your Stay Now
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>

      {/* Why Choose Emoyeni - Floating Cards */}
      <div className="absolute bottom-16 sm:bottom-20 left-2 right-2 sm:left-4 sm:right-4 z-10 hidden md:block">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4">
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="flex items-center mb-2">
                <Mountain className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="font-semibold text-gray-900">Scenic Location</h3>
              </div>
              <p className="text-sm text-gray-700">Breathtaking views of Mpumalanga's natural beauty</p>
            </div>
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="flex items-center mb-2">
                <Star className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="font-semibold text-gray-900">5-Star Service</h3>
              </div>
              <p className="text-sm text-gray-700">Award-winning hospitality and personalized care</p>
            </div>
            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
              <div className="flex items-center mb-2">
                <Camera className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="font-semibold text-gray-900">Safari Gateway</h3>
              </div>
              <p className="text-sm text-gray-700">Perfect base for Kruger Park adventures</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Activities Section */}
    <section className="py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Explore Mpumalanga</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
            Discover the wonders of Mpumalanga while staying at Emoyeni Lodge
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <Trees className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Kruger National Park</h3>
            <p className="text-sm sm:text-base text-gray-600 px-2">World-famous wildlife sanctuary just 30 minutes away</p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <Mountain className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Blyde River Canyon</h3>
            <p className="text-sm sm:text-base text-gray-600 px-2">Third largest canyon in the world with spectacular views</p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Panorama Route</h3>
            <p className="text-sm sm:text-base text-gray-600 px-2">Scenic drive featuring waterfalls and viewpoints</p>
          </div>

          <div className="text-center group">
            <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
              <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">God's Window</h3>
            <p className="text-sm sm:text-base text-gray-600 px-2">Breathtaking cliff-top views over the Lowveld</p>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">More Adventures Await</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Safari Tours</h4>
                <p className="text-gray-600 text-xs sm:text-sm">Big 5 game drives and guided bush walks</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Cultural Experiences</h4>
                <p className="text-gray-600 text-xs sm:text-sm">Visit local villages and traditional markets</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Adventure Sports</h4>
                <p className="text-gray-600 text-xs sm:text-sm">White water rafting and zip-lining</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Wine Tasting</h4>
                <p className="text-gray-600 text-xs sm:text-sm">Local vineyards and wine estates</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Hiking Trails</h4>
                <p className="text-gray-600 text-xs sm:text-sm">Mountain trails and nature walks</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-3 h-3 bg-amber-600 rounded-full mr-3 mt-2"></div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Photography Tours</h4>
                <p className="text-gray-600 text-xs sm:text-sm">Capture stunning landscapes and wildlife</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Hero;