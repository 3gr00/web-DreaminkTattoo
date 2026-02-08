import fondo2 from '../assets/fondo-logo.webp';

function Hero({ onOpenModal }) { // Añadida la prop
    return (
        <section 
            className="relative h-screen w-full flex flex-col text-white text-center bg-cover bg-top"
            style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.2)), url(${fondo2})` }}
        >
            <div className="mt-auto mb-16 px-4 z-10">
                <h2 className="text-3xl sm:text-5xl font-bold mb-4 drop-shadow-2xl">
                    Tu piel es el <span className="font-amatic text-6xl text-teal-500">lienzo</span>, nosotros ponemos el <span className="font-lora text-6xl text-teal-500">arte</span>.
                </h2>
                <p className="text-base sm:text-xl mb-8 max-w-2xl mx-auto drop-shadow-lg">
                    Descubre el arte del tatuaje con diseños únicos y personalizados
                </p>
                
                {/* AHORA ESTE BOTÓN SÍ ABRE EL MODAL */}
                <button 
                    onClick={onOpenModal}
                    className="bg-cyan-800 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg font-bold"
                >
                    ¡Quiero tatuarme!
                </button>
            </div>
        </section>
    );
}

export default Hero;




