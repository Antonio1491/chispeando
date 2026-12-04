import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import TikTokIcon from './icons/TikTokIcon';
import { whatsappUrl } from '../data/contact';

const exploreLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nuestra historia', href: '#nuestra-historia' },
    { name: 'Patio-laboratorio', href: '#patio-laboratorio' },
    { name: 'Programas', href: '#programas' },
    { name: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
];

const socialClass =
    'w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary-dark transition-colors';

const Footer = () => {
    return (
        <footer className="bg-primary-dark text-white pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-3xl font-heading font-bold text-white">
                                Chispeando<span className="text-accent">Ideas</span>
                            </span>
                        </div>
                        <p className="text-gray-300 max-w-sm mb-4">
                            Proyecto educativo familiar dedicado a despertar la curiosidad de los niños mediante experiencias de ciencia y tecnología con enfoque STEAM.
                        </p>
                        <p className="text-accent font-semibold max-w-sm">
                            Ciencia, juego, pensamiento crítico y tecnología con propósito.
                        </p>
                    </div>

                    <nav aria-label="Explora">
                        <h2 className="text-xl font-bold mb-6">Explora</h2>
                        <ul className="space-y-4">
                            {exploreLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-300 hover:text-accent transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="text-xl font-bold mb-6">Contacto</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-300">
                                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                                <span>Mérida, Yucatán, México</span>
                            </li>
                            <li>
                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors"
                                >
                                    <Phone size={20} className="text-accent shrink-0" />
                                    <span>WhatsApp: 999 451 9579</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:hola@chispeandoideas.mx"
                                    className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors"
                                >
                                    <Mail size={20} className="text-accent shrink-0" />
                                    <span>hola@chispeandoideas.mx</span>
                                </a>
                            </li>
                        </ul>
                        <div className="flex gap-3 mt-6">
                            <a href="https://www.facebook.com/robocoding3.0" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialClass}>
                                <Facebook size={20} />
                            </a>
                            <a href="https://www.instagram.com/chispeandoideas/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialClass}>
                                <Instagram size={20} />
                            </a>
                            <a href="https://www.tiktok.com/@chispeandoideas" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={socialClass}>
                                <TikTokIcon size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-gray-300 text-sm">
                    <p>&copy; {new Date().getFullYear()} Chispeando Ideas. Todos los derechos reservados.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
