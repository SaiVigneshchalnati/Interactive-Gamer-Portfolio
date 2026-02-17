import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, Shield, Zap } from 'lucide-react';

const techTree = [
    { name: 'Survival', level: 90, class: 'S-Tier', color: 'bg-[#f7df1e]' },
    { name: 'Rusher', level: 85, class: 'A-Tier', color: 'bg-[#61dafb]' },
    { name: 'Sniper', level: 80, class: 'A-Tier', color: 'bg-[#339933]' },
    { name: 'IGL', level: 95, class: 'S-Tier', color: 'bg-[#38bdf8]' },
    { name: 'SUPPORTER', level: 75, class: 'A-Tier', color: 'bg-[#D327F5]' },
];

export const About = () => {
    return (
        <div id="about" className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative">
            {/* Tech Background */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, #333 1px, transparent 0)',
                backgroundSize: '40px 40px'
            }}></div>

            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-5 gap-8 items-center relative z-10">

                {/* Avatar Card */}
                <div className="md:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, rotateY: 90 }}
                        whileInView={{ opacity: 1, rotateY: 0 }}
                        transition={{ duration: 0.8 }}
                        className="bg-gray-900 border-2 border-neon-purple rounded-xl overflow-hidden relative shadow-[0_0_30px_rgba(176,38,255,0.2)]"
                    >
                        <div className="bg-gradient-to-b from-neon-purple/20 to-transparent p-6 text-center border-b border-gray-800">
                            <div className="w-32 h-32 mx-auto bg-black rounded-full border-4 border-neon-green flex items-center justify-center mb-4 relative overflow-hidden">
                                <img src="https://i.pinimg.com/736x/c2/f4/70/c2f4704cd9590977e1a7c52020d9db64.jpg" alt="Profile" className="w-full h-full object-cover" />
                                <div className="absolute bottom-0 right-0 w-6 h-6 bg-neon-green rounded-full border-4 border-black"></div>
                            </div>
                            <h3 className="text-2xl font-game font-bold text-white">SVx X PR!ME</h3>
                            <p className="text-neon-green font-code text-sm">Pro Level Gamer</p>
                        </div>

                        <div className="p-6 space-y-4 font-game text-gray-300 text-sm">
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span>Class</span>
                                <span className="text-white">First Rank</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span>Guild</span>
                                <span className="text-white">X PRIME!</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-800 pb-2">
                                <span>Server</span>
                                <span className="text-white">Asia/India</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Specialty</span>
                                <span className="text-white">FPS/Battle Royale</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Tech Tree / Skills */}
                <div className="md:col-span-3">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-game font-bold text-white mb-8 flex items-center">
                            <Cpu className="text-neon-green mr-3" />
                            SKILLㅤPROFILE
                        </h2>

                        <div className="space-y-6">
                            {techTree.map((tech, index) => (
                                <div key={tech.name} className="relative group">
                                    <div className="flex justify-between text-sm mb-2 font-game text-gray-300">
                                        <span className="flex items-center">
                                            <Zap className="w-3 h-3 text-neon-green mr-2" />
                                            {tech.name}
                                        </span>
                                        <span className={`${tech.class === 'S-Tier' ? 'text-yellow-400' : 'text-purple-400'}`}>
                                            {tech.class}
                                        </span>
                                    </div>

                                    <div className="h-4 bg-gray-800 rounded-sm skew-x-[-10deg] overflow-hidden border border-gray-700 group-hover:border-white/30 transition-colors">
                                        <motion.div
                                            className={`h-full ${tech.color} shadow-[0_0_10px_currentColor]`}
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${tech.level}%` }}
                                            transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>



                    </motion.div>
                </div>

            </div>
        </div>
    );
};
