import React from 'react';
import { motion } from 'framer-motion';

// Replace these with your actual imports
import work1 from '../assets/work-1.jpg';
import work2 from '../assets/work-2.jpg';
import work3 from '../assets/work-3.jpg';
import work4 from '../assets/work-4.jpg';
import work5 from '../assets/work-5.jpg';
import work6 from '../assets/work-6.jpg';
import work7 from '../assets/work-7.jpg';

const Work = () => {
  const images = [
    { src: work1, className: "col-span-1 md:col-span-1 md:row-span-2", title: "Latest projects", sub: "Brown hair wave" },
    { src: work2, className: "col-span-1 md:col-span-1 md:row-span-1", title: "Latest projects", sub: "Brown hair wave" },
    { src: work4, className: "col-span-2 md:col-span-2 md:row-span-2", title: "Latest projects", sub: "Brown hair wave" },
    { src: work5, className: "col-span-1 md:col-span-1 md:row-span-1", title: "Latest projects", sub: "Brown hair wave" },
    { src: work3, className: "col-span-1 md:col-span-1 md:row-span-1", title: "Latest projects", sub: "Brown hair wave" },
    { src: work6, className: "col-span-1 md:col-span-1 md:row-span-1", title: "Latest projects", sub: "Brown hair wave" },
    { src: work7, className: "col-span-2 md:col-span-2 md:row-span-1", title: "Latest projects", sub: "Brown hair wave" },
  ];

  return (
    <section className="bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${item.className} overflow-hidden group relative cursor-pointer`}
            >
              {/* Image with Zoom Effect */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Pink Background Slide Up */}
              <div className="absolute inset-0 bg-[#FFC0CB]/80 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

              {/* Text Content Sliding Up */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end overflow-hidden">
                <div className="translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-out delay-75">
                  <p className="text-black text-xs uppercase tracking-widest font-medium mb-1">
                    {item.title}
                  </p>
                  <h3 className="text-black text-xl md:text-2xl font-semibold">
                    {item.sub}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;