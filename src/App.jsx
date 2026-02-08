import './App.css'
import { useState } from 'react';
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Location from './components/Location'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app w-full">
      {/* Pasamos la función al Header -> Navbar */}
      <Header onOpenModal={openModal} />
      
      {/* Pasamos la función al Hero */}
      <Hero onOpenModal={openModal} />
      
      <About />
      <Services />
      <Location />
      <Footer />

      {/* El modal solo se renderiza UNA VEZ aquí */}
      <ContactModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  )
}

export default App;
