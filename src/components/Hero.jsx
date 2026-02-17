import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Gamepad2, Code2, Zap } from 'lucide-react';

export const Hero = () => {
    const markers = useMemo(() => Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        initialX: Math.random() * 1000 - 500,
        initialY: Math.random() * 600 - 300,
        moveX: Math.random() * 1000 - 500,
        moveY: Math.random() * 600 - 300,
        duration: 15 + Math.random() * 15,
        type: Math.random() > 0.5 ? 'player' : 'loot'
    })), []);
    return (
        <div id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden bg-black">

            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://i.pinimg.com/1200x/0d/ad/a1/0dada1304d2febe68713b744d347d6de.jpg"
                        alt="Battlefield Background"
                        className="w-full h-full object-cover opacity-50"
                    />
                </div>

                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#2a2a2a_1px,transparent_1px),linear-gradient(to_bottom,#2a2a2a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 mix-blend-overlay"></div>

                {/* Battle Royale Radar Sweep */}
                <motion.div
                    className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(0,255,65,0.05)_360deg)] opacity-20 mix-blend-screen"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />

                {/* Blue Zone Pulse */}
                <motion.div
                    className="absolute inset-0 border-[2px] border-blue-500/20 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    style={{ maskImage: 'radial-gradient(circle, transparent 40%, black 100%)' }}
                />

                {/* Map Markers (Players/Loot) */}
                {markers.map((marker) => (
                    <motion.div
                        key={marker.id}
                        className={`absolute w-3 h-3 ${marker.type === 'player' ? 'border-b-[8px] border-b-red-500/60 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent w-0 h-0' : 'bg-yellow-400/50 w-2 h-2 rounded-sm rotate-45'}`}
                        initial={{ x: marker.initialX, y: marker.initialY, opacity: 0 }}
                        animate={{
                            x: [marker.initialX, marker.moveX],
                            y: [marker.initialY, marker.moveY],
                            opacity: [0, 0.8, 0]
                        }}
                        transition={{
                            duration: marker.duration,
                            repeat: Infinity,
                            ease: "linear",
                            repeatType: "reverse"
                        }}
                        style={{ left: '50%', top: '50%' }}
                    />
                ))}

                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/80 to-dark-bg"></div>
            </div>

            <div className="z-10 text-center px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center justify-center space-x-4 mb-6">
                        <span className="px-4 py-1 rounded-full border border-neon-green/30 bg-neon-green/10 text-neon-green font-code text-sm tracking-widest uppercase flex items-center">
                            <Code2 className="w-4 h-4 mr-2" /> DevilMode: Active
                        </span>
                        <span className="px-4 py-1 rounded-full border border-neon-purple/30 bg-neon-purple/10 text-neon-purple font-game text-sm tracking-widest uppercase flex items-center">
                            <Gamepad2 className="w-4 h-4 mr-2" /> Rank: Elite
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black font-game text-white mb-4 tracking-tighter neon-text">
                        SVx  X  PRIME
                    </h1>

                    <div className="text-3xl md:text-5xl font-code mb-8 h-20 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
                        <TypeAnimation
                            sequence={[
                                'Pro Gamer: PUBG',
                                1000,
                                'Pro Gamer: Free Fire',
                                1000,
                                'Pro Gamer: GTA V',
                                1000,
                                'Pro Gamer: Among Us',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-white to-neon-purple"
                        />
                    </div>

                    <p className="max-w-2xl mx-auto text-gray-400 font-sans text-lg mb-10 leading-relaxed">
                        Dominated the battlegrounds of <span className="text-white font-bold">PUBG</span> & <span className="text-white font-bold">Free Fire</span>.
                        Conquering virtual worlds by night, claiming victory by dawn.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 65, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border-2 border-neon-green text-neon-green font-game font-bold text-lg tracking-wider hover:bg-neon-green hover:text-black transition-all"
                            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 80%, 90% 100%, 0 100%, 0 20%)' }}
                        >
                            VIEW LOADOUT
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(176, 38, 255, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border-2 border-neon-purple text-neon-purple font-game font-bold text-lg tracking-wider hover:bg-neon-purple hover:text-black transition-all"
                            style={{ clipPath: 'polygon(0 0, 90% 0, 100% 20%, 100% 100%, 10% 100%, 0 80%)' }}
                        >
                            START MATCH
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-1/4 left-10 hidden lg:block opacity-20 animate-pulse-slow">
                <Zap className="w-24 h-24 text-neon-green" />
            </div>
            <div className="absolute bottom-1/4 right-10 hidden lg:block opacity-20 animate-pulse-slow">
                <Gamepad2 className="w-24 h-24 text-neon-purple" />
            </div>

        </div>
    );
};


