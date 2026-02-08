

import tattoo1 from '../assets/collage/image1.png';
import tattoo2 from '../assets/collage/image2.webp';
import tattoo3 from '../assets/collage/image3.jpg';
import tattoo4 from '../assets/collage/image4.jpg';
import tattoo5 from '../assets/collage/image5.jpg';

function About() {
  return (
    <section id="sobre-mi" className="py-16 bg-gray-100 w-full overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          
          <h2 className="font-rocker w-fit mx-auto bg-black text-white px-8 py-4 rounded-lg text-2xl md:text-3xl font-bold text-center mb-12 shadow-xl">
            Sobre Mí
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* TEXTO */}
            <div className="about-text order-2 lg:order-1 lg:col-span-5 space-y-6">
              <p className="text-lg leading-relaxed text-gray-700 font-medium border-l-4 border-black pl-4">
                Soy Tania, una tatuadora profesional con más de 2 años de experiencia.
              </p>
              <p className="text-base leading-relaxed text-gray-600">
                Mi pasión es el arte corporal y ayudar a mis clientes a expresar su identidad a través de diseños únicos y significativos. 

              </p>
            </div>

            {/* COLLAGE CON TAMAÑOS VARIADOS (5 FOTOS) */}
            <div className="about-collage order-1 lg:order-2 lg:col-span-7 grid grid-cols-4 grid-rows-3 gap-3 h-[500px]">
              
              {/* 1. Foto Principal: Alta y Estrecha (Vertical) */}
              <div className="col-span-2 row-span-3 overflow-hidden rounded-xl shadow-lg group">
                <img 
                  src={tattoo1} 
                  alt="Tania Artist" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>

              {/* 2. Foto Superior Derecha: Ancha (Horizontal) */}
              <div className="col-span-2 row-span-1 overflow-hidden rounded-xl shadow-md group">
                <img 
                  src={tattoo2} 
                  alt="Tattoo 1" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

              {/* 3. Foto Central Pequeña */}
              <div className="col-span-1 row-span-1 overflow-hidden rounded-xl shadow-md group">
                <img 
                  src={tattoo3} 
                  alt="Tattoo 2" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

              {/* 4. Foto Central Pequeña (Compañera de la 3) */}
              <div className="col-span-1 row-span-1 overflow-hidden rounded-xl shadow-md group">
                <img 
                  src={tattoo4} 
                  alt="Tattoo 3" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

              {/* 5. Foto Inferior Derecha: Larga y delgada */}
              <div id='servicios' className="col-span-2 row-span-1 overflow-hidden rounded-xl shadow-md group">
                <img 
                  src={tattoo5} 
                  alt="Tattoo 4" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}



export default About;