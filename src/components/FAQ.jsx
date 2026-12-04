import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CloudWave from './CloudWave';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { faqs } from '../data/faq';
import { whatsappUrl } from '../data/contact';

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="preguntas-frecuentes" aria-labelledby="faq-titulo" className="relative pt-20 pb-28 md:pb-32 bg-bg-main">
            <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-10">
                    <h2 id="faq-titulo" className="text-3xl md:text-4xl font-bold font-heading text-primary-dark mb-4">
                        Preguntas <span className="text-primary">frecuentes</span>
                    </h2>
                    <p className="text-lg text-gray-600">Lo que las familias suelen preguntarnos antes de venir.</p>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const buttonId = `faq-pregunta-${index}`;
                        const panelId = `faq-respuesta-${index}`;
                        return (
                            <div key={faq.question} className="bg-white rounded-2xl border border-gray-100 shadow-sm">
                                <h3>
                                    <button
                                        type="button"
                                        id={buttonId}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="w-full min-h-[56px] flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-primary-dark rounded-2xl"
                                    >
                                        <span>{faq.question}</span>
                                        <ChevronDown
                                            aria-hidden="true"
                                            size={22}
                                            className={`shrink-0 text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    hidden={!isOpen}
                                    className="px-5 pb-5 text-gray-600 leading-relaxed"
                                >
                                    {faq.answer}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-10 text-center">
                    <p className="text-gray-600 mb-4">¿Tienes otra duda? Con gusto te la resolvemos.</p>
                    <a
                        href={whatsappUrl('Hola, tengo una pregunta sobre Chispeando Ideas.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-accent hover:bg-orange-500 text-primary-dark px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
                    >
                        <WhatsAppIcon size={18} />
                        Preguntar por WhatsApp
                    </a>
                </div>
            </div>

            <CloudWave fillClassName="fill-primary-dark" />
        </section>
    );
};

export default FAQ;
