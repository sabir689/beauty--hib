import React from 'react';
import { motion } from 'framer-motion';

// Replace these with your actual imports
import blog1 from '../assets/blog-1.jpg';
import blog2 from '../assets/blog-2.jpg';
import blog3 from '../assets/blog-3.jpg';

const blogs = [
  {
    id: 1,
    image: blog1,
    category: "Tips From Makeup Artists You've Never Heard",
    author: "Rosie Chapman",
    date: "Jun 15, 2020",
    icon: "🖼️"
  },
  {
    id: 2,
    image: blog2,
    category: "Everything I Learned From A Professional Makeup Artist",
    author: "Rosie Chapman",
    date: "Jun 15, 2020",
    icon: "📄"
  },
  {
    id: 3,
    image: blog3,
    category: "10 Makeup-Artist Tips That Surprised (and Delighted) Us",
    author: "Rosie Chapman",
    date: "Jun 15, 2020",
    icon: "▶️"
  }
];

const Blog = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12 relative">
          <span className="text-pink-400 uppercase tracking-[0.3em] text-[20px] font-bold ">
            Makeup Artist Tips
          </span>
          <h2 className="text-5xl md:text-7xl  mt-4 text-slate-800 " 
              style={{ fontFamily: "'Mr De Haviland', cursive" }}>
            Makeup Artist Tips
          </h2>
          {/* Subtle Grid Dot Background behind text if needed */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 opacity-10">
            <div className="grid grid-cols-4 gap-1">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-pink-400 rounded-full" />
              ))}
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-64 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.category} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Floating Icon */}
                <div className="absolute -bottom-4 left-6 bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-md text-[10px] z-10 border border-gray-50">
                   {post.icon}
                </div>
              </div>

              {/* Content Card */}
              <div className="bg-white p-8 pt-10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-x border-b border-gray-50">
                <h3 className="text-lg font-medium leading-snug text-slate-800 mb-4 hover:text-pink-400 transition-colors cursor-pointer">
                  {post.category}
                </h3>
                <div className="flex items-center text-[11px] text-gray-400 uppercase tracking-wider font-medium">
                  <span>{post.author}</span>
                  <span className="mx-2">|</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;