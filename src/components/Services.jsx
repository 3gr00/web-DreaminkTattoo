function Services() {
    const services = [
        {
            title: "Tatuajes Personalizados",
            description: "Diseños únicos creados especialmente para ti",
        },
        {
            title: "Cover-ups",
            description: "Cubre y transforma tatuajes antiguos",
        },
        {
            title: "Restauración",
            description: "Refresca y renueva tus tatuajes existentes",
        }
    ];

    return (
        <section className="py-12 sm:py-16 md:py-20 bg-white w-full">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="font-rocker text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-8 sm:mb-12 text-gray-800">Servicios</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gray-50 p-4 sm:p-6 rounded-lg text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105">
                                <h3 className="text-base sm:text-lg md:text-xl mb-3 sm:mb-4 text-red-500 font-bold">{service.title}</h3>
                                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">{service.description}</p>
                                <span className="font-bold text-red-500 text-base sm:text-lg md:text-xl">{service.price}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;
