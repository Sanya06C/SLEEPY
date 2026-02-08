import React, { useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const getRotationTransition = (duration, from, loop = true) => ({
    from,
    to: from + 360,
    ease: 'linear',
    duration,
    type: 'tween',
    repeat: loop ? Infinity : 0
});

const getTransition = (duration, from) => ({
    rotate: getRotationTransition(duration, from),
    scale: {
        type: 'spring',
        damping: 20,
        stiffness: 300
    }
});

const CircularText = ({
    text,
    spinDuration = 20,
    onHover = 'speedUp',
    className = ''
}) => {
    const letters = Array.from(text);
    const controls = useAnimation();
    const rotation = useMotionValue(0);
    const { isDark } = useTheme();

    useEffect(() => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: getTransition(spinDuration, start)
        });
    }, [spinDuration, text, onHover, controls, rotation]);

    const handleHoverStart = () => {
        const start = rotation.get();

        if (!onHover) return;

        let transitionConfig;
        let scaleVal = 1;

        switch (onHover) {
            case 'slowDown':
                transitionConfig = getTransition(spinDuration * 2, start);
                break;
            case 'speedUp':
                transitionConfig = getTransition(spinDuration / 4, start);
                break;
            case 'pause':
                transitionConfig = {
                    rotate: { type: 'spring', damping: 20, stiffness: 300 },
                    scale: { type: 'spring', damping: 20, stiffness: 300 }
                };
                break;
            case 'goBonkers':
                transitionConfig = getTransition(spinDuration / 20, start);
                scaleVal = 0.8;
                break;
            default:
                transitionConfig = getTransition(spinDuration, start);
        }

        controls.start({
            rotate: start + 360,
            scale: scaleVal,
            transition: transitionConfig
        });
    };

    const handleHoverEnd = () => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: getTransition(spinDuration, start)
        });
    };

    // Calculate radius for circular letter arrangement
    const radius = 60; // Radius in pixels

    return (
        <motion.div
            className={`m-0 mx-auto rounded-full relative font-black text-center cursor-pointer origin-center ${className}`}
            style={{ rotate: rotation }}
            initial={{ rotate: 0 }}
            animate={controls}
            onMouseEnter={handleHoverStart}
            onMouseLeave={handleHoverEnd}
        >
            {letters.map((letter, i) => {
                const angle = (360 / letters.length) * i;
                const angleRad = ((angle - 90) * Math.PI) / 180; // -90 to start at top

                // Calculate circular position
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;

                // Transform: position on circle + rotate letter to follow curve
                const transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle}deg)`;

                return (
                    <span
                        key={i}
                        className={`absolute left-1/2 top-1/2 font-bold transition-all duration-500 ${isDark ? 'text-blue-300' : 'text-amber-700'}`}
                        style={{
                            transform,
                            WebkitTransform: transform
                        }}
                    >
                        {letter}
                    </span>
                );
            })}
        </motion.div>
    );
};

export default CircularText;
