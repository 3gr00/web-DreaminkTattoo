import { useState } from 'react';

function Navbar({ onOpenModal }) { // Recibe la prop de App
  const [isOpen, setIsOpen] = useState(false); // Este es solo para el menú móvil

  const handleMobileClick = () => {
    onOpenModal();
    setIsOpen(false); // Cierra el menú hamburguesa al abrir el modal
  };

  return (
    <nav className="relative">
      {/* Mobile menu button */}
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col items-center w-10 z-50">
        <span className={`block w-6 h-0.5 bg-white transition-all my-1 ${isOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white transition-all my-1 ${isOpen ? 'rotate-45 -translate-y-0.5' : ''}`}></span>
      </button>

      {/* Desktop menu */}
      <ul className="hidden md:flex space-x-8 items-center">
        <li><a href="#sobre-mi" className="hover:text-red-400 transition-colors">Sobre mí</a></li>
        <li><a href="#servicios" className="hover:text-red-400 transition-colors">Servicios</a></li>
        <li><a href="#ubicacion" className="hover:text-red-400 transition-colors">Ubicación</a></li>
        <li>
          <button onClick={onOpenModal} className="bg-white text-black hover:bg-red-700 hover:text-white px-4 py-2 rounded-lg font-bold transition-all transform hover:scale-105">
            ¡Quiero tatuarme!
          </button>
        </li>
      </ul>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="absolute top-full right-0 bg-black flex flex-col p-6 border-t border-gray-800 shadow-lg w-64 z-50">
          <li><a href="#sobre-mi" onClick={() => setIsOpen(false)} className="text-white block py-3">Sobre mí</a></li>
          <li><a href="#servicios" onClick={() => setIsOpen(false)} className="text-white block py-3">Servicios</a></li>
          <li><a href="#ubicacion" onClick={() => setIsOpen(false)} className="text-white block py-3">Ubicación</a></li>
          <li><button onClick={handleMobileClick} className="bg-white text-black px-4 py-2 rounded-lg font-bold w-full mt-4">¡Quiero tatuarme!</button></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;