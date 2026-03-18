import React from 'react';
import service1 from '../assets/services-1.jpg';
import service2 from '../assets/services-2.jpg';
import service3 from '../assets/services-3.jpg';
import service4 from '../assets/services-4.jpg';
import serviceBg from '../assets/services-bg.png';

const Service = () => {
    const services = [
        { id: 1, img: service1, title: "Daily Makeup", price: "20.0", position: "bottom" },
        { id: 2, img: service2, title: "Wedding Makeup", price: "50.0", position: "top" },
        { id: 3, img: service3, title: "Event Makeup", price: "30.0", position: "bottom" },
        { id: 4, img: service4, title: "Creative Makeup", price: "70.0", position: "top" },
    ];

    return (
        <section className="relative w-full py-24 bg-white overflow-hidden">
            {/* Artistic Background Layer */}
            <img 
                src={serviceBg} 
                alt="bg" 
                className="absolute top-0 left-0 w-full h-auto opacity-30 pointer-events-none -translate-y-10"
            />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header Section with centered text */}
                <div className="text-center mb-20">
                    <span className="text-[#e65a8a] uppercase tracking-[0.4em] text-xs font-bold block mb-3">
                        Best Makeup Services
                    </span>
                    <h2 className="text-5xl md:text-6xl font-['Dancing_Script'] text-gray-800 leading-tight">
                        Professional makeup
                    </h2>
                </div>

                {/* The Checkerboard Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 max-w-7xl mx-auto border-t border-gray-100">
                    {services.map((service) => (
                        <div key={service.id} className="flex flex-col group">
                            
                            {/* IF POSITION IS TOP: Show Text then Image */}
                            {service.position === "top" && (
                                <>
                                    <div className="h-[120px] flex flex-col justify-center items-start px-8 bg-white border-b border-gray-50">
                                        <h3 className="text-gray-900 font-bold tracking-widest text-sm uppercase mb-1">{service.title}</h3>
                                        <p className="text-[#e65a8a] text-xs font-medium italic">From ${service.price}</p>
                                    </div>
                                    <div className="flex-grow overflow-hidden aspect-[3/4]">
                                        <img src={service.img} alt={service.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                                    </div>
                                </>
                            )}

                            {/* IF POSITION IS BOTTOM: Show Image then Text */}
                            {service.position === "bottom" && (
                                <>
                                    <div className="flex-grow overflow-hidden aspect-[3/4]">
                                        <img src={service.img} alt={service.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                                    </div>
                                    <div className="h-[120px] flex flex-col  justify-center items-start px-8 bg-white border-t border-gray-50">
                                        <h3 className="text-gray-900 font-bold tracking-widest text-sm uppercase mb-1">{service.title}</h3>
                                        <p className="text-[#e65a8a] text-xs font-medium italic">From ${service.price}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Service;