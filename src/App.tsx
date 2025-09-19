import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import About from './components/About';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleBookNow = (room) => {
    setSelectedRoom(room);
    setCurrentPage('booking');
  };

  const handleViewAllRooms = () => {
    setCurrentPage('rooms');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'rooms':
        return <Rooms onBookNow={handleBookNow} />;
      case 'about':
        return <About />;
      case 'gallery':
        return <Gallery />;
      case 'booking':
        return <Booking selectedRoom={selectedRoom} />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero onBookNow={() => setCurrentPage('booking')} />
            <Rooms onBookNow={handleBookNow} onViewAllRooms={handleViewAllRooms} preview={true} />
            <About preview={true} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
}

export default App;