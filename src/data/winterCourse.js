// Datos del curso "Chispas de Invierno". Toda la promoción (cinta, sección y botón
// del Hero) se apaga sola al pasar `endsAt`, así que no hay que quitarla a mano.
export const winterCourse = {
    name: 'Chispas de Invierno',
    anchor: 'chispas-de-invierno',
    tagline: 'Ciencia, juego y mucha diversión',
    summary: 'Seis días para imaginar, experimentar, construir y aprender jugando.',
    schedule: '9:00 a 12:00 h',
    // Último día del curso (30 de diciembre) a las 23:59, hora local.
    endsAt: new Date(2026, 11, 30, 23, 59, 59),
    weeks: [
        { label: 'Semana 1', days: ['Lun 21', 'Mar 22', 'Mié 23'], month: 'dic' },
        { label: 'Semana 2', days: ['Lun 28', 'Mar 29', 'Mié 30'], month: 'dic' },
    ],
    // `text` es la frase completa (se usa en la actividad destacada); `short` va en las fichas.
    activities: [
        { icon: 'Bot', text: 'Construiremos un robot pintor que se llevarán a casa', short: 'Robot pintor', featured: true },
        { icon: 'Zap', text: 'Experimentaremos creando circuitos en papel', short: 'Circuitos en papel' },
        { icon: 'Gem', text: 'Cultivaremos cristales en nuestro laboratorio', short: 'Cristales en el laboratorio' },
        { icon: 'Snowflake', text: 'Crearemos tormentas de nieve', short: 'Tormentas de nieve' },
        { icon: 'Cookie', text: 'Decoraremos nuestras galletas navideñas', short: 'Galletas navideñas' },
        { icon: 'Sparkles', text: 'Haremos slime navideño', short: 'Slime navideño' },
        { icon: 'FlaskConical', text: '¡Y muchas aventuras científicas más!', short: 'Y muchas aventuras más' },
    ],
    prices: {
        full: 1200,
        week1: 700,
        week2: 800, // incluye el robot
        perDay: 300,
    },
    whatsappUrl:
        'https://wa.me/529994519579?text=' +
        encodeURIComponent('¡Hola! Quiero reservar lugar en el curso Chispas de Invierno para mi hijo/a.'),
};

export const isWinterCourseActive = () => new Date() <= winterCourse.endsAt;
