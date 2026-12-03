import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Sticker ilustrado (public/1-7.png) que flota suavemente. Se posiciona con className.
const Sticker = ({ src, className, duration, delay = 0, drift = [0, -14, 0] }) => {
    const reduceMotion = useReducedMotion();

    return (
        <motion.img
            src={src}
            alt=""
            aria-hidden="true"
            width={96}
            height={96}
            decoding="async"
            draggable={false}
            animate={reduceMotion ? undefined : { y: drift }}
            transition={{ repeat: Infinity, duration, ease: 'easeInOut', delay }}
            className={`absolute z-10 pointer-events-none select-none drop-shadow-lg ${className}`}
        />
    );
};

export default Sticker;
