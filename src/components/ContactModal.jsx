import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

function ContactModal({ isOpen, onClose }) {
  const formRef = useRef(); // Referencia para el formulario
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Reemplaza estos valores con tus credenciales de EmailJS
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        alert("¡Solicitud enviada con éxito! Tania te contactará pronto.");
        setIsSending(false);
        onClose(); // Cerramos el modal
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Algo falló al enviar. Inténtalo de nuevo.");
        setIsSending(false);
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>

      <div className="relative bg-zinc-900 w-full max-w-lg rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden transform transition-all">
        <div className="px-6 py-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">Nueva Cita</h3>
            <button onClick={onClose} className="text-zinc-400 hover:text-white text-3xl focus:outline-none">&times;</button>
          </div>

          <form ref={formRef} className="space-y-6" onSubmit={sendEmail}>
            <div className="flex flex-col space-y-2">
              <label className="text-zinc-400 text-sm font-medium ml-1">Nombre y Apellidos</label>
              <input 
                name="user_name" // <--- Importante
                type="text" 
                required
                placeholder="Ej: Juan Pérez" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-red-600 outline-none transition-all" 
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-zinc-400 text-sm font-medium ml-1">Email</label>
              <input 
                name="user_email" // <--- Importante
                type="email" 
                required
                placeholder="juangarcia@gmail.com" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-red-600 outline-none transition-all" 
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-zinc-400 text-sm font-medium ml-1">Número de teléfono</label>
              <input 
                name="user_phone" // <--- Importante
                type="tel" 
                required
                placeholder="612 345 678" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-red-600 outline-none transition-all" 
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-zinc-400 text-sm font-medium ml-1">Tu proyecto o idea</label>
              <textarea 
                name="message" // <--- Importante
                required
                placeholder="Cuéntanos un poco más sobre lo que tienes en mente..." 
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white h-32 focus:ring-2 focus:ring-red-600 outline-none resize-none transition-all"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              disabled={isSending}
              className={`w-full ${isSending ? 'bg-zinc-700' : 'bg-red-600 hover:bg-red-700'} text-white font-bold py-4 rounded-xl transition-all uppercase tracking-widest mt-2 shadow-lg`}
            >
              {isSending ? 'Enviando...' : 'Enviar Solicitud'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactModal;