import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Leaf, Cpu, Snowflake } from 'lucide-react';
import CloudWave from './CloudWave';
import Sticker from './Sticker';
import { winterCourse, isWinterCourseActive } from '../data/winterCourse';
import WhatsAppIcon from './icons/WhatsAppIcon';

const badges = [
    { icon: FlaskConical, label: 'Ciencia práctica' },
    { icon: Leaf, label: 'Laboratorio al aire libre' },
    { icon: Cpu, label: 'Tecnología e IA' },
];

// Stickers ilustrados (public/1-7.png) que orbitan a la niña. Los más grandes
// van arriba/izquierda y los pequeños abajo para no tapar su rostro.
const orbitStickers = [
    { src: '/5.png', className: 'top-[0%] right-[2%] w-16 sm:w-20 md:w-24', duration: 5, drift: [0, -10, 0] },
    { src: '/7.png', className: 'top-[6%] -left-2 w-20 sm:w-24 md:w-28', duration: 7, delay: 0.6, drift: [0, -8, 0] },
    { src: '/6.png', className: 'top-[44%] -right-3 w-14 sm:w-16 md:w-20', duration: 6, delay: 0.3, drift: [0, -12, 0] },
    { src: '/1.png', className: 'bottom-[8%] -left-1 w-14 sm:w-16 md:w-20', duration: 6.5, delay: 1, drift: [0, -9, 0] },
    { src: '/3.png', className: 'bottom-[12%] right-0 w-12 sm:w-14 md:w-16', duration: 7.5, delay: 1.4, drift: [0, -8, 0] },
];

// Decoración suelta sobre el fondo morado (solo pantallas amplias).
const looseStickers = [
    { src: '/2.png', className: 'top-[22%] left-[5%] w-24 opacity-60 hidden sm:block', duration: 8 },
    { src: '/4.png', className: 'bottom-[16%] left-[46%] w-14 opacity-80 hidden lg:block', duration: 6, delay: 1.2 },
];

const Hero = () => {
    // La cinta del curso de invierno suma ~36px a la barra fija, así que se compensa el espacio superior.
    const winterActive = isWinterCourseActive();

    return (
        <section data-track-location="hero" className={`relative pb-16 md:pb-24 overflow-hidden ${winterActive ? 'pt-36 md:pt-48' : 'pt-28 md:pt-40'} bg-gradient-to-br from-primary via-[#3F2E86] to-deep-blue`}>
            {/* Background ambient blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-science/20 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Stickers sueltos sobre el fondo */}
            {looseStickers.map((sticker) => (
                <Sticker key={sticker.src} {...sticker} />
            ))}

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-8">
                {/* Text Content */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-6xl font-bold font-heading text-white leading-tight mb-3"
                    >
                        Donde la{' '}
                        <span
                            className="text-accent"
                            style={{ WebkitTextStroke: '6px white', paintOrder: 'stroke fill', strokeLinejoin: 'round' }}
                        >
                            curiosidad
                        </span>{' '}
                        se convierte en <span className="text-science">descubrimiento</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-base sm:text-lg md:text-xl text-white/80 mb-5 max-w-lg"
                    >
                        Ciencia, tecnología y creatividad para niños de 4 a 10 años en nuestro laboratorio al aire libre.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="flex flex-col lg:flex-row items-center gap-3 w-full max-w-[280px] sm:max-w-xs lg:max-w-none mx-auto lg:mx-0 lg:w-auto mb-6"
                    >
                        <a
                            href={winterActive ? `#${winterCourse.anchor}` : '#programas'}
                            className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] whitespace-nowrap bg-accent hover:bg-orange-500 text-primary-dark text-sm sm:text-base px-5 md:px-6 py-2.5 md:py-3.5 rounded-full font-bold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
                        >
                            {winterActive ? (
                                <>
                                    <Snowflake size={18} className="shrink-0" />
                                    Conoce Chispas de Invierno
                                </>
                            ) : (
                                'Descubre nuestras clases'
                            )}
                        </a>
                        <a
                            href="https://wa.me/529994519579"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] whitespace-nowrap border-2 border-white/40 hover:border-white text-white text-sm sm:text-base px-5 md:px-6 py-2.5 md:py-3.5 rounded-full font-bold transition-all"
                        >
                            <WhatsAppIcon size={18} className="text-[#25D366] shrink-0" />
                            Escríbenos por WhatsApp
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="flex flex-wrap justify-center md:justify-start gap-2.5"
                    >
                        {badges.map((badge) => (
                            <span
                                key={badge.label}
                                className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full"
                            >
                                <badge.icon size={14} className="text-accent shrink-0" />
                                {badge.label}
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* Media: niña científica con órbita decorativa */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="w-full md:w-1/2 relative flex justify-center md:justify-end"
                >
                    <div className="relative w-[250px] sm:w-[320px] md:w-[380px] lg:w-[420px] aspect-[4/5] flex items-end justify-center">
                        {/* Halo de fondo */}
                        <div className="absolute inset-0 -z-10 flex items-center justify-center">
                            <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-tr from-accent/30 via-science/25 to-white/10 blur-2xl"></div>
                        </div>

                        {/* Anillo tipo órbita */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 m-auto w-[92%] h-[92%] rounded-full border-2 border-dashed border-white/25 animate-spin-slow"
                        ></div>
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 m-auto w-[75%] h-[75%] rounded-full border border-white/15 animate-spin-slow-reverse"
                        ></div>

                        {/* Stickers orbitando a la niña */}
                        {orbitStickers.map((sticker) => (
                            <Sticker key={sticker.src} {...sticker} />
                        ))}

                        {/* Niña científica (foco principal) */}
                        <img
                            src="/nina_navidad.png"
                            alt="Niña científica con gorro navideño sosteniendo slime verde, lista para experimentar"
                            className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-2xl"
                        />
                    </div>
                </motion.div>
            </div>

            <CloudWave fillClassName="fill-white" />
        </section>
    );
};

export default Hero;
