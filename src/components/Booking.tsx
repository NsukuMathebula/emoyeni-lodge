import React, { useState } from 'react';
import { Calendar, Users, CreditCard, Building, Mail } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
}

interface BookingProps {
  selectedRoom: Room | null;
}

const Booking: React.FC<BookingProps> = ({ selectedRoom }) => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    paymentMethod: 'eft'
  });

  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleDateChange = (field: string, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
    
    if (bookingData.checkIn && bookingData.checkOut && selectedRoom) {
      const checkIn = new Date(field === 'checkIn' ? value : bookingData.checkIn);
      const checkOut = new Date(field === 'checkOut' ? value : bookingData.checkOut);
      const diffTime = checkOut.getTime() - checkIn.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        setNights(diffDays);
        setTotalPrice(diffDays * selectedRoom.price);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with your payment processor
    alert(`Booking submitted for ${selectedRoom?.name || 'room'}. Payment method: ${bookingData.paymentMethod.toUpperCase()}`);
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Book Your Stay</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Complete your reservation at Emoyeni Lodge
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
          {selectedRoom && (
            <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-amber-50 rounded-lg">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">{selectedRoom.name}</h3>
              <p className="text-sm sm:text-base text-gray-600">Selected room type: {selectedRoom.type}</p>
              <p className="text-xl sm:text-2xl font-bold text-amber-600 mt-2">R{selectedRoom.price} per night</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Date Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Check-in Date
                </label>
                <input
                  type="date"
                  value={bookingData.checkIn}
                  onChange={(e) => handleDateChange('checkIn', e.target.value)}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={bookingData.checkOut}
                  onChange={(e) => handleDateChange('checkOut', e.target.value)}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 inline mr-2" />
                Number of Guests
              </label>
              <select
                value={bookingData.guests}
                onChange={(e) => setBookingData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Guest Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  value={bookingData.firstName}
                  onChange={(e) => setBookingData(prev => ({ ...prev, firstName: e.target.value }))}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  value={bookingData.lastName}
                  onChange={(e) => setBookingData(prev => ({ ...prev, lastName: e.target.value }))}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => setBookingData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700 mb-4">Payment Method</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="eft"
                    checked={bookingData.paymentMethod === 'eft'}
                    onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="mr-3"
                  />
                  <CreditCard className="w-5 h-5 mr-3 text-amber-600" />
                  <div>
                    <div className="font-semibold text-sm sm:text-base">EFT Payment</div>
                    <div className="text-xs sm:text-sm text-gray-600">Electronic Funds Transfer</div>
                  </div>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="deposit"
                    checked={bookingData.paymentMethod === 'deposit'}
                    onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="mr-3"
                  />
                  <Building className="w-5 h-5 mr-3 text-amber-600" />
                  <div>
                    <div className="font-semibold text-sm sm:text-base">Bank Deposit</div>
                    <div className="text-xs sm:text-sm text-gray-600">Direct bank transfer</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Bank Deposit Details */}
            {bookingData.paymentMethod === 'deposit' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center text-sm sm:text-base">
                  <Building className="w-5 h-5 mr-2 text-blue-600" />
                  Banking Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Bank Name:</span>
                    <p className="text-gray-900">First National Bank (FNB)</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Account Name:</span>
                    <p className="text-gray-900">Emoyeni Lodge (Pty) Ltd</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Account Number:</span>
                    <p className="text-gray-900 font-mono">62547891234</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Branch Code:</span>
                    <p className="text-gray-900 font-mono">250655</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Account Type:</span>
                    <p className="text-gray-900">Business Cheque Account</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Reference:</span>
                    <p className="text-gray-900">Use your surname + booking date</p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded">
                  <p className="text-xs sm:text-sm text-amber-800">
                    <strong>Important:</strong> Please use your surname and booking date as the payment reference. 
                    After making the deposit, upload your proof of payment below.
                  </p>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Proof of Payment to:
                  </label>
                  <div className="flex items-center p-3 bg-white border border-gray-300 rounded-lg">
                    <Mail className="w-5 h-5 text-amber-600 mr-3" />
                    <span className="font-medium text-gray-900 text-sm sm:text-base">payments@emoyenilodge.co.za</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2">
                    Please include your booking reference and contact details in the email.
                  </p>
                </div>
              </div>
            )}
            {/* Booking Summary */}
            {nights > 0 && selectedRoom && (
              <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm sm:text-base">Booking Summary</h4>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span>Room: {selectedRoom.name}</span>
                    <span>R{selectedRoom.price}/night</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration: {nights} night{nights > 1 ? 's' : ''}</span>
                    <span>R{selectedRoom.price} × {nights}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base sm:text-lg pt-2 border-t">
                    <span>Total Amount:</span>
                    <span className="text-amber-600">R{totalPrice}</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 sm:py-4 sm:px-6 rounded-lg text-base sm:text-lg transition-colors duration-300"
            >
              Complete Booking
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;