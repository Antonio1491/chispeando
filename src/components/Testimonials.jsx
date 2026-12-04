import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ThumbsUp } from 'lucide-react';
import Sticker from './Sticker';

const Testimonials = () => {
    // Reseñas reales de Facebook (recomendaciones a Chispeando Ideas)
    const testimonials = [
        {
            name: 'Melissa Amanecer',
            role: 'Reseña en Facebook · Curso de invierno',
            text: 'Mi hijo tomó el curso de invierno con ellos y cada día estaba más emocionado por regresar. Además de disfrutar los experimentos, también regresó con conceptos de ciencia que lo ayudan a iniciarse e interesarse en la materia. La atención siempre fue alegre y respetuosa por parte de los maestros. ¡Sin duda lo recomiendo!',
        },
        {
            name: 'Laura Hidalgo',
            role: 'Reseña en Facebook',
            text: 'Mi hijo disfrutó el curso, lo recomiendo ampliamente ya que fomenta la curiosidad de los niños de cómo funcionan ciertas cosas. Siempre preguntaba si habría curso al día siguiente.',
        },
    ];

    return (
        <section id="familias" className="relative overflow-hidden py-20 bg-white">
            {/* Stickers sueltos en las esquinas (solo pantallas amplias) */}
            <Sticker src="/7.png" className="top-[8%] left-[4%] w-24 opacity-70 hidden lg:block" duration={8} />
            <Sticker src="/4.png" className="bottom-[22%] right-[5%] w-16 opacity-80 hidden lg:block" duration={6} delay={1} />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-4">
                        Lo que dicen <span className="text-primary">las familias</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed mb-5">
                        Cada pequeño vive una experiencia diferente, pero hay algo que compartimos: las ganas de descubrir.
                        Conoce lo que las familias han vivido junto a nosotros.
                    </p>
                    <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full">
                        <ThumbsUp size={14} className="shrink-0" />
                        Recomendado por el 100 % · 9 opiniones en Facebook
                    </span>
                </div>

                <div className="flex md:grid md:grid-cols-2 gap-6 max-w-4xl mx-auto overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-auto md:px-0 md:overflow-visible pb-4 md:pb-0">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="shrink-0 w-[85vw] sm:w-[360px] md:w-auto snap-center bg-bg-main p-6 sm:p-8 rounded-3xl shadow-md border border-gray-100 relative"
                        >
                            <Quote aria-hidden="true" className="absolute top-6 right-6 text-accent/30" size={36} />
                            <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-6 relative z-10">"{testimonial.text}"</p>
                            <div className="flex items-center gap-3">
                                <div
                                    aria-hidden="true"
                                    className="shrink-0 w-12 h-12 rounded-full bg-primary/15 text-primary font-bold font-heading flex items-center justify-center text-lg"
                                >
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary-dark text-base">{testimonial.name}</h3>
                                    <span className="text-sm text-gray-600">{testimonial.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
