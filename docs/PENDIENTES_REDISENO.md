# Pendientes del rediseño de la home (rama `rediseno-home`)

Datos y recursos que el equipo de Chispeando Ideas debe proporcionar o confirmar. Nada de esto se inventó en el sitio.

## Fotografías
| Recurso | Dónde se usa | Estado |
|---|---|---|
| Foto individual de la fundadora (idealmente acompañando un experimento) | `src/data/about.js` → `founders[0].photo` / `photoAlt` | Pendiente. Hoy se muestra un avatar con icono. |
| Foto individual del fundador (explicando o construyendo una actividad tecnológica) | `src/data/about.js` → `founders[1].photo` / `photoAlt` | Pendiente. Hoy se muestra un avatar con icono. |
| Foto de ambos fundadores en el patio-laboratorio | `src/components/About.jsx` (hoy usa la foto familiar `equipo.webp`) | Opcional: sustituir o complementar. |
| Fotos del patio-laboratorio sin niños identificables (vista general del espacio) | `src/components/OutdoorLab.jsx` | Opcional: hoy se usan fotos de actividades reales. |
| Imagen 1200×630 para compartir en redes (Open Graph) | `index.html` (hoy usa `logotipo.webp`) | Recomendado. |

Las fotos con menores (`equipo.webp`, galería, patio) ya estaban en el sitio. Confirmar que cuentan con autorización de las familias.

## Datos por verificar
1. **Grupos reducidos** (tarjeta "Cada pequeño importa"): confirmar que coincide con la capacidad operativa. Dejar o ajustar el texto en `WhyChooseUs.jsx`.
2. **Indicadores**: se retiraron "2+ años de experiencia", "50+ niños", "8+ talleres" y "70% de familias que regresan" por no estar respaldados. Si se verifican, pueden volver a `StatsBar.jsx`.
3. **Nombres de los fundadores**: no se publicaron. Agregarlos si se desea (y con su autorización).
4. **Dirección exacta y mapa** del patio-laboratorio: la FAQ solo dice "Mérida, Yucatán". Agregar cuando se confirme (`src/data/faq.js` y datos estructurados en `index.html`).
5. **Correo `hola@chispeandoideas.mx`** (footer): el dominio del sitio es `.com`. Confirmar que ese buzón es el vigente.
6. **Facebook** (`facebook.com/robocoding3.0`): confirmar que es la página correcta de Chispeando Ideas.
7. **Aviso de Privacidad y Términos de Servicio** (footer): los enlaces apuntan a `#`. Falta publicar los documentos o quitar los enlaces.
8. **Horarios, precios y disponibilidad**: no se modificaron.

## Pruebas / calidad
- `npm run lint` no se puede ejecutar: `eslint.config.js` falla antes de revisar código (`Cannot read properties of undefined (reading 'recommended')`, línea 13). Es anterior a este rediseño.
- No existe suite de pruebas automatizadas en el repo.
- Las fotos de la galería pesan 160–260 kB cada una (JPEG de WhatsApp). Convertirlas a WebP reduciría el peso de la página.
