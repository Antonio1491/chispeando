// Contenido editorial de "Nuestra historia". Se separa de la presentación para poder
// editar textos sin tocar el componente.
export const story = {
    paragraphs: [
        'Chispeando Ideas nació de una inquietud que compartimos como padres: queríamos que nuestra hija tuviera un espacio donde pudiera explorar la ciencia, hacer preguntas y aprender jugando.',
        'Somos dos ingenieros que decidimos unir nuestra experiencia y pasión por el conocimiento para crear algo diferente.',
        'Desde la ingeniería petroquímica, los sistemas computacionales y la tecnología, diseñamos experiencias que acercan el fascinante mundo de la ciencia a los niños.',
        'Lo que comenzó como una idea para nuestra familia se convirtió en un patio-laboratorio que hoy compartimos con otras familias.',
        'Creemos que los niños no necesitan tener todas las respuestas. Necesitan espacios donde puedan preguntar, experimentar, equivocarse y descubrir.',
    ],
    closing: 'Porque las grandes ideas comienzan con una pequeña chispa de curiosidad.',
};

// Sin nombres: pendientes de confirmar por el equipo (ver docs/PENDIENTES_REDISENO.md).
// `photo` queda en null hasta contar con fotografías auténticas de cada fundador.
export const founders = [
    {
        role: 'Ingeniera Petroquímica',
        description:
            'Su formación profesional permite incorporar conocimientos de química, materiales, transformaciones y fenómenos científicos en las experiencias educativas.',
        icon: 'FlaskConical',
        photo: null,
        photoAlt: null,
    },
    {
        role: 'Ingeniero en Sistemas Computacionales',
        description:
            'Su experiencia en sistemas, tecnología e inteligencia artificial permite acercar el pensamiento computacional, la programación y las nuevas tecnologías a las experiencias educativas.',
        // La maestría en IA está en curso: no presentarla como grado concluido.
        note: 'Cursa estudios de posgrado en Inteligencia Artificial',
        icon: 'Cpu',
        photo: null,
        photoAlt: null,
    },
];
