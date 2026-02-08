import imgStudio from '../assets/img-studio.png';

function Location() {
    return (
        <section id="ubicacion" className="w-full py-12 bg-gray-100 sm:py-16">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 text-center sm:mb-12">
                        <h2 className="mx-auto font-lora w-fit rounded-lg bg-black p-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            Ubicación
                        </h2>
                    </div>

                    <div className="overflow-hidden rounded-lg bg-gray-100 shadow-lg">
                        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                            <div className="flex min-h-[250px] w-full flex-col overflow-hidden rounded-xl">
                                <div className="flex flex-1 flex-col justify-center border-b bg-white p-6 sm:p-8">
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            Dirección
                                        </h3>
                                        <p className="text-gray-600">
                                            Nueva Andalucía, 29660, Marbella, Málaga
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col justify-center p-2 sm:p-4">
                                    <div
                                        className="h-48 rounded-xl bg-cover bg-[center_top_20%] shadow-lg sm:h-64"
                                        style={{ backgroundImage: `url(${imgStudio})` }}
                                    >
                                    </div>
                                </div>
                            </div>

                            <div className="relative min-h-[400px] w-full">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d892.2918060893724!2d-4.976166982799343!3d36.499398396915545!3m2!1i1024!2i768!4f13.1!5e1!3m2!1ses!2ses!4v1770519359933!5m2!1ses!2ses"
                                    className="absolute inset-0 h-full w-full border-0 rounded-xl shadow-sm"
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade">
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Location;
