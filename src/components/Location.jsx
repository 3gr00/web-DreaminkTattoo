
import imgStudio from '../assets/img-studio.png';

function Location() {
    return (
        <section id="ubicacion" className="py-12 sm:py-16 bg-gray-100 w-full">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-8 sm:mb-12">
                        <h2 className="font-rocker w-fit mx-auto bg-black text-white p-4 rounded-lg text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                            Ubicación
                        </h2>
                    </div>

                    <div className="bg-gray-100 rounded-lg shadow-lg overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                            <div className="flex flex-col min-h-[250px] w-full rounded-xl overflow-hidden">
                                {/* Bloque SUPERIOR: Dirección */}
                                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center bg-white border-b ">
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                            Dirección
                                        </h3>
                                        <p className="text-gray-600">
                                            Nueva Andalucía, 29660, Marbella, Málaga
                                        </p>
                                    </div>
                                </div>

                                {/* Bloque INFERIOR: Transporte */}
                                <div className="flex-1 p-2 sm:p-4 flex flex-col justify-center">
                                    <div 
                                    className="h-48 sm:h-64 bg-cover rounded-xl shadow-lg bg-position-[center_top_20%]"
                                        style={{ 
                                            backgroundImage: `url(${imgStudio})`,
                                            backgroundSize: '100%'
                                        }}
                                    >
                                    </div>
                                </div>
                            </div>

                            <div className="relative h-64 sm:h-96 lg:h-full min-h-[400px] ">
                                <iframe
                                    className="w-full h-full"
                                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d801.8142219245874!2d-4.975550245687804!3d36.49966059700958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2ses!4v1770431853348!5m2!1ses!2ses"
                                    allowfullscreen=""
                                    loading="lazy"
                                    referrerpolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Location;
