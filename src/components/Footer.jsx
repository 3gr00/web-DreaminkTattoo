function Footer() {
    return (
        <footer className="bg-black text-white py-8 sm:py-12 w-full">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 mb-8 sm:mb-12">
                        <div className="footer-section flex-1 text-center">
                            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-red-500">Dreamink Tattoo</h3>
                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">Arte corporal profesional con diseños únicos y personalizados.</p>
                        </div>
                        <div className="footer-section flex-1 text-center">
                            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-red-500">Contacto</h4>
                            <p className="text-gray-300 text-sm sm:text-base">Tel: +34 123 456 789</p>
                            <p className="text-gray-300 text-sm sm:text-base">Email: info@taniatattoo.com</p>
                            <p className="text-gray-300 text-sm sm:text-base">Marbella, España</p>
                        </div>
                        <div className="footer-section flex-1 text-center">
                            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-red-500">Horario</h4>
                            <p className="text-gray-300 text-sm sm:text-base">Lunes - Viernes: 10:00 - 20:00</p>
                            <p className="text-gray-300 text-sm sm:text-base">Sábado: 10:00 - 18:00</p>
                            <p className="text-gray-300 text-sm sm:text-base">Domingo: Cerrado</p>
                        </div>
                    </div>
                    <div className="text-center pt-4 sm:pt-8 border-t border-gray-800">
                        <p className="text-gray-400 text-xs sm:text-sm">&copy; 2026 Dreamink Tattoo. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>

            {/* ICONO INSTAGRAM */}
            <a
                className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-50 p-2 size-16 sm:size-20 flex items-center justify-center rounded-full hover:scale-110 transition-transform shadow-2xl"
                style={{ background: "linear-gradient(54deg, #f9ce34 0%, #ee2a7b 40%, #6228d7 100%)" }}
                href="https://www.instagram.com/Dreamink.tattoo"
                target="_blank"
                rel="noopener noreferrer"
            >
                <svg className="w-8 h-8 sm:w-10 sm:h-10 fill-white">
                    <use href="./src/assets/sprite.svg#instagram"></use>
                </svg>
            </a>
        </footer>
    );
}

export default Footer;
