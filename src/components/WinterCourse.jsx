import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, Gem, Snowflake, Cookie, Sparkles, FlaskConical, CalendarDays, Clock, Users, MapPin, Quote } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { winterCourse, isWinterCourseActive } from '../data/winterCourse';
import fotoInvierno from '../assets/imagenes/foto3131.jpeg';

const icons = { Bot, Zap, Gem, Snowflake, Cookie, Sparkles, FlaskConical };

const money = (n) => `$${n.toLocaleString('es-MX')}`;

// Nieve: puntos blancos en un mosaico de 400px que se desplaza (ver animación snow-fall).
const snowBackground = {
    backgroundImage: [
        'radial-gradient(2px 2px at 30px 40px, rgba(255,255,255,.9), transparent)',
        'radial-gradient(1.5px 1.5px at 120px 90px, rgba(255,255,255,.7), transparent)',
        'radial-gradient(2.5px 2.5px at 210px 20px, rgba(255,255,255,.8), transparent)',
        'radial-gradient(1.5px 1.5px at 300px 150px, rgba(255,255,255,.6), transparent)',
        'radial-gradient(2px 2px at 60px 230px, rgba(255,255,255,.8), transparent)',
        'radial-gradient(2.5px 2.5px at 170px 300px, rgba(255,255,255,.9), transparent)',
        'radial-gradient(1.5px 1.5px at 350px 260px, rgba(255,255,255,.7), transparent)',
        'radial-gradient(2px 2px at 260px 360px, rgba(255,255,255,.6), transparent)',
    ].join(','),
    backgroundSize: '400px 400px',
};

const infoChips = [
    { icon: MapPin, label: 'Caucel II, Mérida' },
    { icon: Clock, label: '18 horas de ciencia' },
    { icon: Users, label: 'Cupo limitado' },
];

const WinterCourse = () => {
    if (!isWinterCourseActive()) return null;

    const { prices, activities, weeks } = winterCourse;
    const featured = activities.find((a) => a.featured);
    const others = activities.filter((a) => !a.featured);
    const FeaturedIcon = icons[featured.icon];
    const savings = prices.week1 + prices.week2 - prices.full;
    const weekPrices = [prices.week1, prices.week2];

    return (
        <section id={winterCourse.anchor} className="bg-white pt-6 pb-16 md:pb-20 scroll-mt-32">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#16205f] via-deep-blue to-[#2b2a78] text-white shadow-xl p-6 sm:p-8 md:p-12"
                >
                    {/* Noche de invierno: nieve que cae despacio + resplandores */}
                    <div
                        aria-hidden="true"
                        style={snowBackground}
                        className="absolute inset-0 opacity-70 pointer-events-none animate-snow-fall motion-reduce:animate-none"
                    />
                    <div aria-hidden="true" className="absolute -top-20 -right-20 w-80 h-80 bg-science/20 rounded-full blur-[110px] pointer-events-none" />
                    <div aria-hidden="true" className="absolute -bottom-24 -left-16 w-72 h-72 bg-accent/10 rounded-full blur-[110px] pointer-events-none" />

                    {/* En móvil los grupos se reordenan (precio antes que la lista); en escritorio son 2 columnas */}
                    <div className="relative z-10 flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-12">
                        <div className="contents lg:flex lg:flex-col lg:justify-between lg:gap-7">
                            {/* Encabezado */}
                            <div className="order-1 lg:order-none">
                                <span className="inline-flex items-center gap-1.5 bg-accent text-primary-dark text-xs sm:text-sm font-extrabold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                                    <Snowflake size={14} />
                                    Inscripciones abiertas
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold font-heading leading-tight mb-2">
                                    Chispas de <span className="text-accent">Invierno</span>
                                </h2>
                                <p className="text-science font-bold text-lg mb-1">{winterCourse.tagline}</p>
                                <p className="text-white/85 text-base sm:text-lg">{winterCourse.summary}</p>
                            </div>

                            {/* Datos prácticos */}
                            <div className="order-3 lg:order-none flex flex-wrap gap-2">
                                {infoChips.map(({ icon: Icon, label }) => (
                                    <span key={label} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-sm font-semibold px-3 py-1.5 rounded-full">
                                        <Icon size={15} className="text-accent shrink-0" />
                                        {label}
                                    </span>
                                ))}
                            </div>

                            {/* Actividades: el robot como estrella + fichas cortas */}
                            <div className="order-5 lg:order-none">
                                <h3 className="text-sm font-bold uppercase tracking-wide text-white/70 mb-3">Qué vamos a hacer</h3>
                                <div className="flex items-center gap-3 bg-accent/15 border border-accent/60 rounded-2xl p-3.5 mb-3">
                                    <span className="shrink-0 bg-accent text-primary-dark rounded-xl p-2.5">
                                        <FeaturedIcon size={24} />
                                    </span>
                                    <p className="font-bold text-base sm:text-lg leading-snug">{featured.text}</p>
                                </div>
                                <ul className="grid grid-cols-2 gap-2.5">
                                    {others.map(({ icon, short }) => {
                                        const Icon = icons[icon];
                                        return (
                                            <li key={short} className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-3 py-2.5">
                                                <Icon size={18} className="text-accent shrink-0" />
                                                <span className="font-semibold text-sm leading-snug">{short}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Opinión de una familia que tomó un curso de invierno */}
                            <figure className="order-6 lg:order-none relative bg-white/10 border border-white/15 rounded-2xl p-5">
                                <Quote aria-hidden="true" size={28} className="absolute top-4 right-4 text-accent/40" />
                                <blockquote className="text-white/90 italic text-sm sm:text-base pr-8">
                                    “Mi hijo tomó el curso de invierno con ellos y cada día estaba más emocionado por regresar.”
                                </blockquote>
                                <figcaption className="mt-2 text-sm font-bold text-white/70">
                                    Melissa Amanecer · Reseña en Facebook
                                </figcaption>
                            </figure>
                        </div>

                        <div className="contents lg:flex lg:flex-col lg:gap-6">
                            {/* Foto real de un curso anterior */}
                            <img
                                src={fotoInvierno}
                                alt="Niños con gorros navideños trabajando en una mesa al aire libre junto a su facilitadora disfrazada de Santa"
                                loading="lazy"
                                decoding="async"
                                className="order-4 lg:order-none w-full aspect-[16/10] object-cover rounded-2xl ring-1 ring-white/20 shadow-lg"
                            />

                            {/* Fechas, precios y botón */}
                            <div className="order-2 lg:order-none flex flex-col gap-4">
                                <p className="flex flex-wrap items-center gap-x-5 gap-y-1 font-bold text-base sm:text-lg">
                                    <span className="inline-flex items-center gap-2">
                                        <CalendarDays size={18} className="text-accent" />
                                        Del 21 al 30 de diciembre
                                    </span>
                                    <span className="inline-flex items-center gap-2">
                                        <Clock size={18} className="text-accent" />
                                        {winterCourse.schedule}
                                    </span>
                                </p>

                                <div className="grid sm:grid-cols-2 gap-3">
                                    {weeks.map((week, i) => (
                                        <div key={week.label} className="bg-white/10 border border-white/20 rounded-2xl p-4">
                                            <p className="text-sm font-bold uppercase tracking-wide text-science mb-2">{week.label}</p>
                                            <div className="flex flex-wrap gap-1.5 mb-3">
                                                {week.days.map((day) => (
                                                    <span key={day} className="bg-white text-primary-dark text-sm font-bold px-2.5 py-1 rounded-lg">
                                                        {day}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-3xl font-extrabold font-heading leading-none">{money(weekPrices[i])}</p>
                                            {i === 1 && <p className="text-sm text-white/80 mt-1.5">Incluye tu robot pintor</p>}
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 ring-2 ring-accent rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
                                    <div>
                                        <p className="font-bold text-lg leading-tight">Todo el curso</p>
                                        <p className="text-sm font-semibold text-accent">Ahorras {money(savings)}</p>
                                    </div>
                                    <p className="text-4xl font-extrabold font-heading text-accent">{money(prices.full)}</p>
                                </div>

                                <p className="text-sm text-white/80 text-center">
                                    O por día: <span className="font-bold text-white">{money(prices.perDay)}</span> · Precio especial para hermanos
                                </p>

                                <a
                                    href={winterCourse.whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 min-h-[48px] whitespace-nowrap bg-accent hover:bg-orange-500 text-primary-dark text-lg px-8 py-3.5 rounded-full font-bold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all"
                                >
                                    <WhatsAppIcon size={22} />
                                    Reservar lugar
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WinterCourse;
