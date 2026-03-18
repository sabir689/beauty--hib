import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import img1 from '../assets/hero-1.jpg';

const Banner = () => {
    const slides = [
        { id: 1, image: img1, title: "Makeup Artist" },
        { id: 2, image: img1, title: "Bridal Glow" },
    ];

    return (
        /* m-0 p-0 ensures no outer spacing; w-full block removes inline-block gaps */
        <div className="relative w-full h-[500px] md:h-[700px] m-0 p-0 block">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop={true}
                className="mySwiper h-full w-full m-0 p-0"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id} className="m-0 p-0">
                        {/* Gradient background to match the aesthetic */}
                        <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-r from-[#f79bb1] via-[#fbc2cf] to-[#f79bb1]">
                            
                            {/* Background Decorative Script Text */}
                            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/25 text-[120px] md:text-[280px] font-serif italic whitespace-nowrap pointer-events-none z-0 select-none">
                                {slide.title}
                            </h2>

                            {/* The Central Model Image */}
                            <div className="relative z-10 h-full flex items-end justify-center">
                                <img 
                                    src={slide.image} 
                                    alt="Makeup Artistry" 
                                    className="h-[95%] md:h-full w-auto object-contain drop-shadow-2xl"
                                />
                            </div>

                            {/* Bottom Soft Glow Overlay */}
                            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white/20 to-transparent z-20"></div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>{`
                /* Ensure the swiper container itself has no margins */
                .swiper {
                    margin: 0 !important;
                    padding: 0 !important;
                }
                .swiper-button-next, .swiper-button-prev {
                    color: white !important;
                    background: rgba(255, 255, 255, 0.2);
                    width: 45px !important;
                    height: 45px !important;
                    border-radius: 50%;
                }
                .swiper-button-next:after, .swiper-button-prev:after {
                    font-size: 18px !important;
                }
                .swiper-pagination-bullet-active {
                    background: #e65a8a !important;
                }
            `}</style>
        </div>
    );
};

export default Banner;