import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
            animate={{
                x: mousePosition.x - 16,
                y: mousePosition.y - 16,
                scale: isHovering ? 1.5 : 1
            }}
            transition={{
                type: "spring",
                stiffness: 1500,
                damping: 40,
                mass: 0.1
            }}
        >
            <div className="relative flex justify-center items-center w-8 h-8">
                {/* Sniper Scope Cursor */}
                <svg width="32" height="32" viewBox="0 0 32 32" className="text-red-500 drop-shadow-[0_0_2px_rgba(255,0,0,0.8)]">
                    {/* Outer Ring */}
                    <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    {/* Inner Dot */}
                    <circle cx="16" cy="16" r="1.5" fill="currentColor" />
                    {/* Crosshairs */}
                    <line x1="16" y1="0" x2="16" y2="8" stroke="currentColor" strokeWidth="1" />
                    <line x1="16" y1="24" x2="16" y2="32" stroke="currentColor" strokeWidth="1" />
                    <line x1="0" y1="16" x2="8" y2="16" stroke="currentColor" strokeWidth="1" />
                    <line x1="24" y1="16" x2="32" y2="16" stroke="currentColor" strokeWidth="1" />
                </svg>
            </div>
        </motion.div>
    );
};
