// Contacto verificado del sitio. Un solo lugar para el número y el mensaje por defecto de WhatsApp.
export const WHATSAPP_NUMBER = '529994519579';

export const DEFAULT_WHATSAPP_MESSAGE =
    'Hola, conocí Chispeando Ideas a través de su sitio web y me gustaría recibir información sobre sus programas y actividades para niños.';

export const whatsappUrl = (message = DEFAULT_WHATSAPP_MESSAGE) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
