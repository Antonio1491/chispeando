import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Cpu, GraduationCap } from 'lucide-react';
import { story, founders } from '../data/about';
import fotoFamilia from '../assets/imagenes/equipo.webp';

const icons = { FlaskConical, Cpu };

const FounderCard = ({ founder, index }) => {
    const Icon = icons[founder.icon];

    return (
        <motion.li
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl p-6 md:p-7 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left"
        >
            {/* TODO(foto): reemplazar por la fotografía auténtica del fundador (founder.photo). */}
            {founder.photo ? (
                <img
                    src={founder.photo}
                    alt={founder.photoAlt}
                    width="112"
                    height="112"
                    loading="lazy"
                    decoding="async"
                    className="w-28 h-28 rounded-full object-cover shrink-0 ring-4 ring-primary/10"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="w-28 h-28 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-primary/15 via-science/15 to-accent/20 ring-4 ring-primary/10 text-primary"
                >
                    <Icon size={40} />
                </div>
            )}
            <div>
                <h3 className="text-xl font-bold text-primary-dark mb-2">{founder.role}</h3>
                <p className="text-gray-600 leading-relaxed">{founder.description}</p>
                {founder.note && (
                    <p className="mt-3 inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full">
                        <GraduationCap size={14} className="shrink-0" />
                        {founder.note}
                    </p>
                )}
            </div>
        </motion.li>
    );
};

const About = () => {
    return (
        <section id="nuestra-historia" className="py-20 bg-primary/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 mb-14">
                    {/* Foto familiar (origen del proyecto) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full max-w-[280px] md:max-w-none md:w-5/12 shrink-0"
                    >
                        <img
                            src={fotoFamilia}
                            alt="Los dos fundadores de Chispeando Ideas con su hija en el patio, junto a un letrero de madera con las palabras Experimentos, Pascua, Fósiles y Circuitos"
                            width="320"
                            height="569"
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[4/5] object-cover object-top rounded-3xl shadow-lg"
                        />
                    </motion.div>

                    {/* Historia */}
                    <div className="w-full md:w-7/12">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-6">
                            Detrás de <span className="text-primary">Chispeando Ideas</span> hay una historia de familia.
                        </h2>
                        <div className="space-y-4 text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                            {story.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                        <p className="text-xl md:text-2xl font-heading font-semibold text-primary-dark leading-snug">
                            {story.closing}
                        </p>
                    </div>
                </div>

                {/* Fundadores */}
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {founders.map((founder, index) => (
                        <FounderCard key={founder.role} founder={founder} index={index} />
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default About;
