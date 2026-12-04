const WHATSAPP_SELECTOR = 'a[href*="wa.me"], a[href*="api.whatsapp.com"]';

const getLocation = (link) => {
    const container = link.closest('[data-track-location], section[id], nav, footer, section');
    if (!container) return 'unknown';
    return (
        container.dataset.trackLocation ||
        container.id ||
        container.tagName.toLowerCase()
    );
};

export const pushEvent = (event, params = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
};

export const initWhatsAppTracking = () => {
    document.addEventListener('click', (e) => {
        const link = e.target.closest(WHATSAPP_SELECTOR);
        if (!link) return;

        pushEvent('whatsapp_click', {
            link_url: link.href,
            link_text: link.textContent.trim().replace(/\s+/g, ' ').slice(0, 80),
            link_location: getLocation(link),
        });
    });
};
