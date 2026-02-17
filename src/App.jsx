import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Games } from './components/Games';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';

function App() {
    return (
        <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-neon-purple selection:text-white cursor-none">
            <CustomCursor />
            <Navbar />
            <Hero />
            <Games />
            <About />
            <Contact />
        </div>
    );
}

export default App;
