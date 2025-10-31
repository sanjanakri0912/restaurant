
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedRooms from './components/FeaturedRooms';
import Amenities from './components/Amenities';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-secondary text-brand-dark font-sans overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeaturedRooms />
        <Amenities />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;
