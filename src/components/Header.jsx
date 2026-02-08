import Navbar from './Navbar'
import logo from '../assets/logo.webp';

function Header({ onOpenModal }) { // Añadida la prop
    return (
        <header className="flex justify-between items-center p-4 sm:p-6 bg-black text-white fixed top-0 left-0 right-0 z-50">
            <a href="#"> 
                <div className="logo flex items-center gap-4">
                    <img src={logo} alt="Logo" className="w-16 h-16 object-contain" />
                    <h1 className="font-cinzel text-lg sm:text-xl md:text-3xl font-bold text-white">
                        Dreamink Tattoo
                    </h1>
                </div>
            </a>
            {/* Se la pasamos al Navbar */}
            <Navbar onOpenModal={onOpenModal} />
        </header>
    );
}

export default Header;