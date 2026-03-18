import React from 'react';
import aboutpic from '../assets/about-pic.png';
import aboutbf from '../assets/about-bg.png';

const About = () => {
    return (
        <section className="relative w-full py-20 px-6 md:px-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Left Side: Text Content */}
                <div className="relative z-10">
                    {/* Decorative Dot Grid (Optional visual detail) */}
                    <div className="absolute -top-10 -left-10 opacity-20 hidden md:block">
                        <div className="grid grid-cols-5 gap-2">
                            {[...Array(25)].map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                            ))}
                        </div>
                    </div>

                    <h4 className="text-primary font-sans font-semibold tracking-[0.3em] uppercase text-sm mb-4">
                        Make Your Face
                    </h4>
                    
                    <h2 className="text-5xl md:text-7xl font-['Dancing_Script'] text-gray-900 mb-8 leading-tight">
                        The center of attention.
                    </h2>
                    
                    <p className="text-gray-600 leading-relaxed max-w-lg mb-10 font-sans font-light">
                        My love of makeup started young while often sneaking into my mother's makeup 
                        vanity and playing with various shades of lipstick, eyeshadow and blush. 
                        Makeup became a full blown obsession after four years of art school where I 
                        learned to master the airbrush technique.
                    </p>
                    
                    <button className="btn btn-primary rounded-full px-10 py-3 text-white font-bold tracking-widest shadow-lg hover:shadow-primary/30 transition-all border-none bg-[#e65a8a]">
                        CONTACT US
                    </button>
                </div>

                {/* Right Side: Artistic Image Section */}
                <div className="relative flex justify-center items-center">
                    {/* The Background Brush Stroke (aboutbf) */}
                    <img 
                        src={aboutbf} 
                        alt="Artistic Background" 
                        className="absolute w-[110%] max-w-none opacity-80 pointer-events-none"
                    />
                    
                    {/* The Main Model Image (aboutpic) */}
                    <div className="relative z-10">
                        <img 
                            src={aboutpic} 
                            alt="Makeup Artist" 
                            className="w-full h-auto drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;