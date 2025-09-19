import React from 'react';
import { Users, Wifi, Car, Coffee, Tv, Bath, Star } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  capacity: number;
  amenities: string[];
  description: string;
  features: string[];
}

interface RoomsProps {
  onBookNow: (room: Room) => void;
  onViewAllRooms?: () => void;
  preview?: boolean;
}

const Rooms: React.FC<RoomsProps> = ({ onBookNow, onViewAllRooms, preview = false }) => {
  const rooms: Room[] = [
    {
      id: 'super-luxury',
      name: 'Super Luxury Suite',
      type: 'Super Luxury',
      price: 3500,
      image: 'https://imgur.com/mFAfyOm.jpg',
      capacity: 2,
      amenities: ['King Bed', 'Private Balcony', 'Jacuzzi', 'Butler Service'],
      description: 'Our most exclusive suite featuring panoramic views and premium amenities.',
      features: ['180° Mountain Views', 'Private Infinity Pool', 'Premium Linens', 'Champagne Service']
    },
    {
      id: 'luxury',
      name: 'Luxury Room',
      type: 'Luxury',
      price: 2500,
      image: 'https://imgur.com/5gLYcgw.jpg',
      capacity: 2,
      amenities: ['Queen Bed', 'Mountain View', 'Mini Bar', 'Rain Shower'],
      description: 'Elegant accommodation with stunning views and luxurious touches.',
      features: ['Mountain Views', 'Marble Bathroom', 'Premium Amenities', '24/7 Room Service']
    },
    {
      id: 'family',
      name: 'Family Room',
      type: 'Family',
      price: 2000,
      image: 'https://imgur.com/qAz0J0w.jpg',
      capacity: 4,
      amenities: ['2 Bedrooms', 'Living Area', 'Kitchenette', 'Garden Access'],
      description: 'Spacious accommodation perfect for families, with separate living areas.',
      features: ['Separate Bedrooms', 'Children\'s Play Area', 'Family Dining', 'Garden Views']
    },
    {
      id: 'standard',
      name: 'Standard Room',
      type: 'Standard',
      price: 1500,
      image: 'https://imgur.com/ekm5AES.jpg',
      capacity: 2,
      amenities: ['Double Bed', 'Garden View', 'En-suite', 'Work Desk'],
      description: 'Comfortable and well-appointed rooms with all essential amenities.',
      features: ['Garden Views', 'Modern Furnishing', 'Complimentary WiFi', 'Daily Housekeeping']
    }
  ];

  const displayRooms = preview ? rooms.slice(0, 2) : rooms;

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Luxury Accommodation
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
            Choose from our carefully designed rooms, each offering unique comfort and stunning views
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {displayRooms.map((room) => (
            <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={room.image} 
                  alt={room.name}
                  className="w-full h-48 sm:h-56 lg:h-64 object-cover"
                />
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-amber-600 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-semibold">
                  {room.type}
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-2 sm:space-y-0">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="text-sm sm:text-base">Up to {room.capacity} guests</span>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-2xl sm:text-3xl font-bold text-amber-600">R{room.price}</div>
                    <div className="text-xs sm:text-sm text-gray-500">per night</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-600 mb-4">{room.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center text-xs sm:text-sm text-gray-600">
                      <div className="w-2 h-2 bg-amber-600 rounded-full mr-2"></div>
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t space-y-3 sm:space-y-0">
                  <div className="flex items-center">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-xs sm:text-sm text-gray-600">Luxury Rating</span>
                  </div>
                  <button
                    onClick={() => onBookNow(room)}
                    className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-300 text-sm sm:text-base w-full sm:w-auto"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {preview && (
          <div className="text-center mt-6 sm:mt-8">
            <button 
              onClick={onViewAllRooms}
              className="text-amber-600 hover:text-amber-700 font-semibold text-base sm:text-lg"
            >
              View All Rooms →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Rooms;