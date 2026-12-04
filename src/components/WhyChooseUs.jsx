import React from 'react';
import { motion } from 'framer-motion';
import { Hand, Lightbulb, Heart, Sparkles } from 'lucide-react';
import imgGrupoReducido from '../assets/imagenes/foto6161.jpeg';
import imgExperimentos from '../assets/imagenes/WhatsApp Image 2026-12-02 at 5.09.39 PM.jpeg';
import imgPadres from '../assets/imagenes/foto5152.jpeg';
import imgTubosEnsayo from '../assets/imagenes/IMG-20250823-WA0037.jpg';

const WhyChooseUs = () => {
    const points = [
        {
            icon: Hand,
            title: 'Aprender haciendo',
            description: 'Los niños participan activamente. Cada experiencia los invita a experimentar, explorar y descubrir por sí mismos.',
            image: imgExperimentos,
            imageAlt: 'Niños con bata de laboratorio armando volcanes en charolas de colores',
        },
        {
            icon: Lightbulb,
            title: 'Conocimiento que se convierte en experiencias',
            description: 'Combinamos nuestros conocimientos profesionales en ingeniería, ciencia y tecnología con una visión educativa cercana a la infancia.',
            image: imgPadres,
            imageAlt: 'Facilitadores del club con un grupo de niños con bata de laboratorio y una bebé en brazos',
        },
        {
            icon: Heart,
            title: 'Cada pequeño importa',
            // PENDIENTE: confirmar que "grupos reducidos" coincide con la capacidad operativa actual.
            description: 'Trabajamos con grupos reducidos para acompañar a los niños durante sus descubrimientos y favorecer su participación.',
            image: imgGrupoReducido,
            imageAlt: 'Un grupo pequeño de niños construyendo con bloques y programando un robot en una mesa del patio',
        },
        {
            icon: Sparkles,
            title: 'Equivocarse también es descubrir',
            description: 'Promovemos la exploración, la creatividad y el aprendizaje a través de los intentos. Cada prueba puede abrir una nueva pregunta.',
            image: imgTubosEnsayo,
            imageAlt: 'Niñas con bata de laboratorio mezclando líquidos de colores en tubos de ensayo',
        },
    ];

    return (
        <section id="porque-nosotros" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-4">
                        ¿Por qué <span className="text-primary">elegirnos</span>?
                    </h2>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {points.map((point, index) => (
                        <motion.li
                            key={point.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative bg-white rounded-3xl p-6 shadow-sm border border-gray-100 overflow-hidden flex flex-col items-start gap-3 min-h-[300px]"
                        >
                            <img
                                src={point.image}
                                alt={point.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            {/* Degradado más cerrado abajo para garantizar contraste del texto */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/80 to-primary-dark/10" />

                            <div className="relative z-10 rounded-xl p-2.5 bg-white/20 text-white">
                                <point.icon size={22} />
                            </div>
                            <h3 className="relative z-10 font-bold text-lg leading-snug text-white mt-auto">
                                {point.title}
                            </h3>
                            <p className="relative z-10 text-sm leading-relaxed text-white/95">
                                {point.description}
                            </p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default WhyChooseUs;
