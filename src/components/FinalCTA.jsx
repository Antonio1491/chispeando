import React from 'react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './icons/WhatsAppIcon';
import Sticker from './Sticker';
import { whatsappUrl } from '../data/contact';

// Cohete (futuro), átomo y matraz alrededor de la niña. Más pequeños que en el Hero
// para no competir con el botón; el matraz solo aparece desde pantallas pequeñas hacia arriba.
const orbitStickers = [
    { src: '/6.png', className: 'top-[2%] -right-2 w-14 sm:w-16 md:w-20', duration: 6, drift: [0, -10, 0] },
    { src: '/5.png', className: 'top-[10%] -left-3 w-12 sm:w-14 md:w-16', duration: 7, delay: 0.5, drift: [0, -8, 0] },
    { src: '/1.png', className: 'bottom-[14%] -left-4 w-12 md:w-14 hidden sm:block', duration: 6.5, delay: 1, drift: [0, -9, 0] },
];

const FinalCTA = () => {
    return (
        <section data-track-location="final-cta" className="bg-primary-dark relative pt-20 pb-16 md:pb-0 overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary-dark to-primary opacity-90"
            />
            {/* Resplandores decorativos */}
            <div className="absolute top-10 left-0 w-72 h-72 bg-science/10 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Sticker suelto sobre el fondo (solo pantallas amplias) */}
            <Sticker src="/2.png" className="top-[8%] left-[4%] w-24 opacity-40 hidden lg:block" duration={8} />

            <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-10">
                {/* Texto + CTA */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white mb-6"
                    >
                        El futuro de tu hijo comienza con una <span className="text-accent relative">chispa<svg aria-hidden="true" className="absolute w-full h-3 -bottom-1 left-0 text-accent/40" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10" fill="currentColor"/></svg></span> de curiosidad.
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-white/85 mb-8 space-y-3 leading-relaxed"
                    >
                        <p>Cada pregunta puede convertirse en un descubrimiento y cada descubrimiento en una nueva forma de aprender.</p>
                        <p>Conoce nuestro patio-laboratorio y descubre las experiencias que tenemos preparadas para los pequeños científicos.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-stretch gap-3 max-w-sm mx-auto md:mx-0"
                    >
                        <a
                            href="#programas"
                            className="inline-flex items-center justify-center min-h-[44px] bg-accent hover:bg-orange-500 text-primary-dark text-base px-6 py-2.5 md:py-3.5 rounded-full font-bold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
                        >
                            Conoce nuestros programas
                        </a>
                        <a
                            href={whatsappUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[44px] border-2 border-white/40 hover:border-white text-white text-base px-5 py-2.5 md:py-3.5 rounded-full font-bold transition-all"
                        >
                            <WhatsAppIcon size={18} className="text-[#25D366] shrink-0" />
                            Quiero conocer el club por WhatsApp
                        </a>
                    </motion.div>
                </div>

                {/* Foto: niña haciendo un experimento, refuerza confianza y marca */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15, duration: 0.6 }}
                    className="w-full md:w-1/2 relative flex justify-center md:justify-end"
                >
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[75%] h-[75%] rounded-full bg-gradient-to-tr from-accent/25 via-science/20 to-white/5 blur-2xl"></div>
                    </div>
                    <div className="relative">
                        {/* Anillos tipo órbita, más tenues que en el Hero */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 m-auto w-[110%] h-[90%] rounded-full border-2 border-dashed border-white/15 animate-spin-slow"
                        ></div>
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 m-auto w-[85%] h-[70%] rounded-full border border-white/10 animate-spin-slow-reverse"
                        ></div>

                        {/* Stickers alrededor de la niña (en móvil solo los dos primeros) */}
                        {orbitStickers.map((sticker) => (
                            <Sticker key={sticker.src} {...sticker} />
                        ))}

                        <img
                            src="/nina_3.png"
                            alt="Niña con playera de Chispeando Ideas y bata de laboratorio vertiendo un líquido rojo en un vaso de precipitados durante un experimento"
                            className="relative z-10 w-[230px] sm:w-[280px] md:w-[300px] lg:w-[340px] drop-shadow-2xl"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
