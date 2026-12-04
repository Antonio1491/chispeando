import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Compass, Puzzle, Sparkles } from 'lucide-react';
import imgPatio from '../assets/imagenes/espacio_seguro.webp';
import imgRobotica from '../assets/imagenes/foto6161.jpeg';
import imgExperimento from '../assets/imagenes/foto5656.jpeg';

const concepts = [
    { icon: FlaskConical, label: 'Experimentar' },
    { icon: Compass, label: 'Explorar' },
    { icon: Puzzle, label: 'Construir' },
    { icon: Sparkles, label: 'Descubrir' },
];

const activities = [
    'Experimentamos con fenómenos científicos.',
    'Construimos y exploramos la tecnología.',
    'Diseñamos y resolvemos pequeños retos.',
    'Estimulamos la creatividad y la imaginación.',
    'Aprendemos que equivocarse también forma parte del descubrimiento.',
];

const OutdoorLab = () => {
    return (
        <section id="patio-laboratorio" className="py-20 bg-bg-main">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-14 mb-12">
                    {/* Texto */}
                    <div className="w-full lg:w-5/12">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-5">
                            Un laboratorio diferente, donde <span className="text-primary">aprender es una aventura</span>.
                        </h2>
                        <div className="space-y-4 text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                            <p>
                                Nuestro patio-laboratorio es un espacio al aire libre diseñado para que los niños aprendan explorando.
                            </p>
                            <p>
                                Aquí no se trata de sentarse a escuchar una explicación. Se trata de tocar, mezclar, construir, observar y descubrir qué sucede cuando ponemos una idea a prueba.
                            </p>
                            <p>Cada experiencia está diseñada con enfoque STEAM y adaptada a la edad de los pequeños.</p>
                        </div>

                        <h3 className="font-bold text-primary-dark mb-3">En nuestro patio:</h3>
                        <ul className="space-y-2 text-gray-700">
                            {activities.map((activity) => (
                                <li key={activity} className="flex items-start gap-2.5">
                                    <span aria-hidden="true" className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0" />
                                    <span>{activity}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Composición editorial de fotos reales */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-7/12 grid grid-cols-2 gap-3 md:gap-4"
                    >
                        <img
                            src={imgPatio}
                            alt="Niños con bata de laboratorio sentados alrededor de una mesa en el patio al aire libre, armando volcanes con charolas de colores"
                            width="1200"
                            height="675"
                            loading="lazy"
                            decoding="async"
                            className="col-span-2 w-full aspect-[16/9] object-cover rounded-3xl shadow-lg"
                        />
                        <img
                            src={imgRobotica}
                            alt="Cuatro niños en una mesa del patio construyendo con bloques y programando un pequeño robot sobre una pista"
                            width="800"
                            height="450"
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md"
                        />
                        <img
                            src={imgExperimento}
                            alt="Niños con bata y googles mezclando líquidos en matraces alrededor de una mesa al aire libre"
                            width="800"
                            height="600"
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md"
                        />
                    </motion.div>
                </div>

                {/* Cuatro verbos de la experiencia */}
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {concepts.map(({ icon: Icon, label }, index) => (
                        <motion.li
                            key={label}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="flex items-center justify-center gap-3 bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100"
                        >
                            <span className="bg-science/15 text-science rounded-xl p-2 shrink-0">
                                <Icon size={22} />
                            </span>
                            <span className="font-bold text-primary-dark">{label}</span>
                        </motion.li>
                    ))}
                </ul>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center text-xl md:text-2xl font-heading font-semibold text-primary-dark leading-snug"
                >
                    Queremos que cada niño se lleve algo más que un experimento: una nueva pregunta, una idea y las ganas de seguir{' '}
                    <span className="text-primary">descubriendo</span>.
                </motion.p>
            </div>
        </section>
    );
};

export default OutdoorLab;
