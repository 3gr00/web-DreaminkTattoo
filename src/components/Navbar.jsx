import { useState } from 'react';

function Navbar({ onOpenModal }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMobileClick = () => {
    onOpenModal();
    setIsOpen(false);
  };

  return (
    <nav className="relative">
      {/* Botón Hamburguesa - Se vuelve invisible al abrirse el menú */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className={`md:hidden flex flex-col justify-center items-end w-8 h-8 z-[60] relative transition-opacity duration-300 ${
          isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="block h-0.5 bg-white w-6 -translate-y-1"></span>
        <span className="block h-0.5 bg-white w-4 my-0.5"></span>
        <span className="block h-0.5 bg-white w-5 translate-y-1"></span>
      </button>

      {/* Menú Full-Screen */}
      <div 
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* Botón de cerrar "X" interno y sutil (opcional, para que el usuario sepa cómo salir) */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-gray-400 text-sm tracking-widest uppercase hover:text-white transition-colors"
        >
          
        </button>

        <ul 
          onClick={(e) => e.stopPropagation()} 
          className="flex flex-col items-center space-y-10"
        >
          <li>
            <a href="#sobre-mi" onClick={() => setIsOpen(false)} className="text-white text-3xl font-light hover:text-red-500 transition-colors tracking-widest uppercase">
              Sobre mí
            </a>
          </li>
          <li>
            <a href="#servicios" onClick={() => setIsOpen(false)} className="text-white text-3xl font-light hover:text-red-500 transition-colors tracking-widest uppercase">
              Servicios
            </a>
          </li>
          <li>
            <a href="#ubicacion" onClick={() => setIsOpen(false)} className="text-white text-3xl font-light hover:text-red-500 transition-colors tracking-widest uppercase">
              Ubicación
            </a>
          </li>
          <li className="pt-6">
            <button 
              onClick={handleMobileClick} 
              className="border border-white text-white px-8 py-3 rounded-full text-lg hover:bg-white hover:text-black transition-all uppercase"
            >
              ¡Quiero tatuarme!
            </button>
          </li>
        </ul>
      </div>

      {/* Menú Desktop (Sin cambios) */}
      <ul className="hidden md:flex space-x-8 items-center">
        <li><a href="#sobre-mi" className="hover:text-red-400 transition-colors">Sobre mí</a></li>
        <li><a href="#servicios" className="hover:text-red-400 transition-colors">Servicios</a></li>
        <li><a href="#ubicacion" className="hover:text-red-400 transition-colors">Ubicación</a></li>
        <li>
          <button onClick={onOpenModal} className="bg-white text-black hover:bg-red-700 hover:text-white px-4 py-2 rounded-lg font-bold transition-all">
            ¡Quiero tatuarme!
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;