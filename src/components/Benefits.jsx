import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Cpu, Wrench, Palette, Calculator } from 'lucide-react';
import fotoFamilia from '../assets/imagenes/equipo.webp';
import fotoExplorando from '../assets/imagenes/foto41412.jpeg';

// Colores de las cinco disciplinas: complementarios de la paleta de marca (mismos tonos que usó StatsBar).
const disciplines = [
    {
        icon: FlaskConical,
        letter: 'S',
        title: 'Ciencia',
        description: 'Experimentar, observar fenómenos, explorar materiales y descubrir cómo suceden las cosas.',
        color: '#3BC6DC',
    },
    {
        icon: Cpu,
        letter: 'T',
        title: 'Tecnología',
        description: 'Conocer herramientas, circuitos, robótica y nuevas formas de resolver problemas.',
        color: '#5A2C8A',
    },
    {
        icon: Wrench,
        letter: 'E',
        title: 'Ingeniería',
        description: 'Diseñar, construir, probar ideas y encontrar soluciones a pequeños desafíos.',
        color: '#FC9C00',
    },
    {
        icon: Palette,
        letter: 'A',
        title: 'Arte',
        description: 'Imaginar, crear, combinar colores y formas, y expresar ideas.',
        color: '#EB5757',
    },
    {
        icon: Calculator,
        letter: 'M',
        title: 'Matemáticas',
        description: 'Medir, comparar, clasificar, reconocer patrones y resolver pequeños retos.',
        color: '#6FA81A',
    },
];

const Benefits = () => {
    return (
        <section id="cada-nino" className="py-20 bg-bg-main">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 mb-14">
                    {/* Texto */}
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-5">
                            Aprender con <span className="text-primary">STEAM</span>, jugando.
                        </h2>
                        <div className="space-y-4 text-lg text-gray-600 leading-relaxed mb-8">
                            <p>
                                La ciencia, la tecnología, la ingeniería, el arte y las matemáticas están presentes en todo lo que nos rodea.
                            </p>
                            <p>
                                En Chispeando Ideas acercamos estos conocimientos a los niños mediante experiencias prácticas donde pueden explorar, crear, experimentar y descubrir cómo funciona el mundo.
                            </p>
                        </div>

                        {/* Credibilidad familiar: lleva a la historia del proyecto */}
                        <a
                            href="#nuestra-historia"
                            className="flex items-center gap-3 bg-white rounded-full pr-5 pl-2 py-2 w-fit shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <img
                                src={fotoFamilia}
                                alt=""
                                width="40"
                                height="40"
                                loading="lazy"
                                decoding="async"
                                className="w-10 h-10 rounded-full object-cover object-top"
                            />
                            <p className="text-sm font-semibold text-gray-700">
                                Un proyecto de <span className="text-primary">familia</span>, para tu familia
                            </p>
                        </a>
                    </div>

                    {/* Media */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2"
                    >
                        <img
                            src={fotoExplorando}
                            alt="Niñas con bata de laboratorio concentradas en su experimento con goteros de colores"
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[4/3] object-cover rounded-3xl shadow-lg"
                        />
                    </motion.div>
                </div>

                {/* Las cinco disciplinas */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-12">
                    {disciplines.map(({ icon: Icon, letter, title, description, color }, index) => (
                        <motion.li
                            key={title}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="relative bg-white rounded-3xl p-5 shadow-sm border border-gray-100 overflow-hidden"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute -top-3 right-2 text-7xl font-heading font-bold opacity-[0.07] select-none"
                                style={{ color }}
                            >
                                {letter}
                            </span>
                            <div
                                className="relative flex items-center justify-center w-11 h-11 rounded-2xl mb-3"
                                style={{ backgroundColor: `${color}1F`, color }}
                            >
                                <Icon size={22} />
                            </div>
                            <h3 className="relative font-bold text-lg text-primary-dark mb-1">{title}</h3>
                            <p className="relative text-sm text-gray-600 leading-relaxed">{description}</p>
                        </motion.li>
                    ))}
                </ul>

                {/* Mensaje de cierre */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center text-xl md:text-2xl font-heading font-semibold text-primary-dark leading-snug"
                >
                    No buscamos que los niños memoricen respuestas. Queremos que aprendan a{' '}
                    <span className="text-primary">hacer preguntas</span>, explorar posibilidades y construir sus propias explicaciones.
                </motion.p>
            </div>
        </section>
    );
};

export default Benefits;
