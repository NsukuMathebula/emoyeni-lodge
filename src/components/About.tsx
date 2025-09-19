import React from 'react';
import { Award, Leaf, Heart, Shield } from 'lucide-react';

interface AboutProps {
  preview?: boolean;
}

const About: React.FC<AboutProps> = ({ preview = false }) => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-amber-600" />,
      title: '5-Star Excellence',
      description: 'Award-winning service and accommodation standards'
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: 'Eco-Friendly',
      description: 'Sustainable practices and environmental conservation'
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: 'Personalized Service',
      description: 'Tailored experiences for every guest'
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Safe & Secure',
      description: '24/7 security and safety protocols'
    }
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              About Emoyeni Lodge
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
              Nestled in the scenic landscapes of Nelspruit, Mpumalanga, Emoyeni Lodge offers an unparalleled 
              luxury experience. Our lodge combines modern elegance with the natural beauty of South Africa, 
              providing guests with a tranquil retreat that celebrates both comfort and adventure.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              From our expertly designed rooms to our world-class amenities, every detail has been carefully 
              crafted to ensure your stay is nothing short of exceptional. Experience the warmth of South African 
              hospitality while enjoying breathtaking views of the surrounding wilderness.
            </p>
            {!preview && (
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1 sm:mb-2">150+</div>
                  <div className="text-sm sm:text-base text-gray-600">Happy Guests</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1 sm:mb-2">10+</div>
                  <div className="text-sm sm:text-base text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1 sm:mb-2">5★</div>
                  <div className="text-sm sm:text-base text-gray-600">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1 sm:mb-2">24/7</div>
                  <div className="text-sm sm:text-base text-gray-600">Service</div>
                </div>
              </div>
            )}
          </div>

          <div>
            <img 
              src="https://imgur.com/12kcc1j.jpg" 
              alt="Lodge exterior" 
              className="rounded-lg shadow-lg w-full h-64 sm:h-80 lg:h-96 object-cover"
            />
          </div>
        </div>

        {!preview && (
          <div className="mt-12 sm:mt-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 sm:mb-12">Why Choose Emoyeni Lodge</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-4 sm:p-6 bg-gray-50 rounded-lg">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">{feature.title}</h4>
                  <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;