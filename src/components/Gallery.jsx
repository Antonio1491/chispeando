import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MediaPlaceholder from './MediaPlaceholder';
import imgCircuitos from '../assets/imagenes/foto_circuitos.webp';
import imgVolcanes from '../assets/imagenes/IMG-20260330-WA0024.jpg';
import imgGrupoLab from '../assets/imagenes/IMG-20260330-WA0028(1).jpg';
import imgRoboticaEquipo from '../assets/imagenes/IMG-20260401-WA0031.jpg';
import imgCircuitosNinas from '../assets/imagenes/IMG-20260401-WA0034.jpg';
import imgAmigasProyecto from '../assets/imagenes/IMG-20260401-WA0060.jpg';
import imgTubosEnsayo from '../assets/imagenes/IMG-20250823-WA0037.jpg';
import imgFiesta1 from '../assets/imagenes/foto5656.jpeg';
import imgFiesta2 from '../assets/imagenes/foto4141.jpeg';
import imgFiesta3 from '../assets/imagenes/foto5657.jpeg';
import imgFiesta4 from '../assets/imagenes/foto5658.jpeg';
import imgFiesta5 from '../assets/imagenes/foto41412.jpeg';

const Gallery = () => {
    const trackRef = useRef(null);

    const items = [
        {
            imgUrl: imgFiesta1,
            alt: 'Niños con bata y googles mezclando líquidos en matraces alrededor de una mesa al aire libre',
        },
        {
            imgUrl: imgFiesta2,
            alt: 'Niños con bata de laboratorio vertiendo líquidos en vasos y matraces en mesas del jardín',
        },
        {
            imgUrl: imgFiesta3,
            alt: 'Facilitadora guiando a niños con bata que experimentan con charolas de colores y material de laboratorio',
        },
        {
            imgUrl: imgFiesta4,
            alt: 'Niños con bata y googles sosteniendo globos inflados con gas en un experimento',
        },
        {
            imgUrl: imgFiesta5,
            alt: 'Niñas con bata usando goteros de colores y matraces con líquidos en una mesa de experimentos',
        },
        {
            imgUrl: imgCircuitos,
            alt: 'Niño armando un circuito eléctrico simple con componentes reales',
        },
        {
            imgUrl: imgVolcanes,
            alt: 'Niños con bata de laboratorio armando volcanes en erupción',
        },
        {
            imgUrl: imgGrupoLab,
            alt: 'Grupo de niños con bata de laboratorio reunidos en una sesión de experimentos',
        },
        {
            imgUrl: imgRoboticaEquipo,
            alt: 'Niños construyendo circuitos y kits de robótica en equipo',
        },
        {
            imgUrl: imgCircuitosNinas,
            alt: 'Niñas armando un kit de circuitos eléctricos',
        },
        {
            imgUrl: imgAmigasProyecto,
            alt: 'Dos niñas sonriendo mientras muestran su proyecto de circuitos',
        },
        {
            imgUrl: imgTubosEnsayo,
            alt: 'Niñas con bata de laboratorio mezclando líquidos de colores en tubos de ensayo',
        },
    ];

    // Se duplica la lista para lograr un loop infinito y continuo del carrusel.
    const loopItems = [...items, ...items];

    const isPausedRef = useRef(false);
    const resumeTimeoutRef = useRef(null);

    const pauseAutoScroll = () => {
        isPausedRef.current = true;
    };

    const resumeAutoScroll = () => {
        isPausedRef.current = false;
    };

    const resumeAutoScrollAfterDelay = () => {
        window.clearTimeout(resumeTimeoutRef.current);
        resumeTimeoutRef.current = window.setTimeout(resumeAutoScroll, 2500);
    };

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;
        // Quien pidió menos movimiento no recibe el desplazamiento automático (puede usar las flechas o deslizar).
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const speed = 0.6; // px por frame: desplazamiento suave y constante
        let rafId;

        const step = () => {
            if (!isPausedRef.current) {
                const singleSetWidth = track.scrollWidth / 2;
                track.scrollLeft += speed;
                if (track.scrollLeft >= singleSetWidth) {
                    track.scrollLeft -= singleSetWidth;
                }
            }
            rafId = requestAnimationFrame(step);
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, []);

    const scrollByCard = (direction) => {
        pauseAutoScroll();
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector('[data-gallery-card]');
        const amount = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
        track.scrollBy({ left: direction * amount, behavior: 'smooth' });
        resumeAutoScrollAfterDelay();
    };

    return (
        <section id="momentos" aria-labelledby="momentos-titulo" className="py-20 bg-bg-main">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 id="momentos-titulo" className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-4">
                        Momentos de <span className="text-primary">nuestro club</span>
                    </h2>
                </div>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() => scrollByCard(-1)}
                        aria-label="Ver fotos anteriores"
                        className="flex items-center justify-center absolute left-1 md:-left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary hover:bg-primary-dark text-white shadow-lg transition-colors"
                    >
                        <ChevronLeft size={22} />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollByCard(1)}
                        aria-label="Ver más fotos"
                        className="flex items-center justify-center absolute right-1 md:-right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary hover:bg-primary-dark text-white shadow-lg transition-colors"
                    >
                        <ChevronRight size={22} />
                    </button>

                    <div
                        ref={trackRef}
                        onMouseEnter={pauseAutoScroll}
                        onMouseLeave={resumeAutoScroll}
                        onTouchStart={pauseAutoScroll}
                        onTouchEnd={resumeAutoScrollAfterDelay}
                        onFocus={pauseAutoScroll}
                        onBlur={resumeAutoScroll}
                        tabIndex={0}
                        role="region"
                        aria-label="Fotografías de las actividades del club"
                        className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {loopItems.map((item, index) => {
                            // La segunda vuelta existe solo para el loop visual: se oculta a lectores de pantalla.
                            const isClone = index >= items.length;
                            return (
                            <motion.div
                                key={`${item.alt}-${index}`}
                                data-gallery-card
                                aria-hidden={isClone || undefined}
                                initial={{ opacity: 0, scale: 0.96 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index % items.length) * 0.06 }}
                                className="shrink-0 w-[72vw] sm:w-[240px] lg:w-[250px] rounded-2xl overflow-hidden shadow-md ring-1 ring-black/5"
                            >
                                {item.imgUrl ? (
                                    <img
                                        src={item.imgUrl}
                                        alt={isClone ? '' : item.alt}
                                        width="400"
                                        height="300"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full aspect-[4/3] object-cover"
                                    />
                                ) : (
                                    // TODO: reemplazar con foto real descrita en el placeholder
                                    <MediaPlaceholder alt={item.alt} label={item.label} ratio="4/3" rounded="rounded-none" />
                                )}
                            </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
