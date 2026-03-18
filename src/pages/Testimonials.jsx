import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

import ts1 from '../assets/ta-1.png'; // Client Image
import ta2 from '../assets/quote-icon.png'; // Large Quote Icon

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "DANIELLE BENTON",
            role: "Blogger/Client",
            image: ts1,
            text: "Rachel you are so amazing at what you do! Thank you so much for everything! I felt so beautiful on our wedding day. Not only are you superwoman with a makeup brush, you are so lovely and such a delight to have around the morning of the wedding!! Any bride would be very lucky to have you part of her big day, I am very grateful that you were part of mine"
        },
        {
            id: 2,
            name: "SOPHIA LOREN",
            role: "Model",
            image: ts1, // Replace with another image if available
            text: "The absolute best experience I've ever had with a makeup artist. The attention to detail and the way she understands skin tones is unmatched. I highly recommend her for any editorial or high-fashion shoots!"
        }
    ];

    return (
        <section className="relative w-full py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 md:px-20 relative">
                
                {/* Large Background Quote Icon */}
                <img 
                    src={ta2} 
                    alt="quote-bg" 
                    className="absolute top-0 left-0 w-64 md:w-[450px] opacity-10 pointer-events-none select-none"
                />

                <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 6000 }}
                    loop={true}
                    className="testimonial-swiper"
                >
                    {reviews.map((review) => (
                        <SwiperSlide key={review.id}>
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 pb-16 pt-10">
                                
                                {/* Client Avatar */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-pink-50 shadow-xl">
                                        <img 
                                            src={review.image} 
                                            alt={review.name} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 text-center md:text-left">
                                    <div className="mb-6">
                                        <h3 className="text-xl md:text-2xl font-bold tracking-widest text-gray-900 uppercase">
                                            {review.name}
                                        </h3>
                                        <span className="text-[#e65a8a] text-sm font-medium">
                                            {review.role}
                                        </span>
                                    </div>
                                    
                                    <p className="text-gray-600 text-lg md:text-xl leading-relaxed italic font-light max-w-4xl">
                                        "{review.text}"
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Custom Pagination Styling */}
            <style dangerouslySetInnerHTML={{ __html: `
                .testimonial-swiper .swiper-pagination {
                    bottom: 0 !important;
                    text-align: right !important;
                    padding-right: 5% !important;
                }
                .testimonial-swiper .swiper-pagination-bullet {
                    background: transparent !important;
                    border: 2px solid #e65a8a !important;
                    opacity: 1 !important;
                    width: 14px;
                    height: 14px;
                }
                .testimonial-swiper .swiper-pagination-bullet-active {
                    background: #e65a8a !important;
                }
            `}} />
        </section>
    );
};

export default Testimonials;