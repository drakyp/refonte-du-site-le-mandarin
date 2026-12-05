import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ReservationDrawer from './components/ReservationDrawer';

function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const openReservation = () => setIsReservationOpen(true);
  const closeReservation = () => setIsReservationOpen(false);

  return (
    <div className="min-h-screen bg-paper paper-grain flex flex-col font-sans text-ink">
      <Navbar onOpenReservation={openReservation} />
      <main className="flex-grow">
        <Hero onOpenReservation={openReservation} />
        <History />
        <Menu onOpenReservation={openReservation} />
        <Gallery />
        <Reviews />
        <Contact onOpenReservation={openReservation} />
      </main>
      <Footer />
      <ReservationDrawer isOpen={isReservationOpen} onClose={closeReservation} />
    </div>
  );
}

export default App;
