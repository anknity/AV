import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { NewsArticle } from '../types';

export default function NewsSection() {
  const articles: NewsArticle[] = [
    {
      id: "1",
      title: "AV Launches New Bike Service In City",
      date: "May 15, 2024",
      category: "Bike Updates",
      summary: "Skip peak-hour traffic seamlessly. We are launching our eco-friendly, fast-pickup bike services in multiple zones today.",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400",
      readTime: "3 min read"
    },
    {
      id: "2",
      title: "Safety Tips For Riders During Rainy Season",
      date: "May 10, 2024",
      category: "Ride Safety",
      summary: "Safety always comes first. Read our essential guideline checklist for commuting comfortably and safely on wet roads.",
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400",
      readTime: "5 min read"
    },
    {
      id: "3",
      title: "Why AV Is The Most Trusted Ride App",
      date: "Apr 25, 2024",
      category: "Electric Vehicles",
      summary: "With verified driver partners, full emergency SOS integration, and zero pricing surges, find out what makes us the top-rated transit app.",
      image: "https://images.unsplash.com/photo-1566008889998-f868a8f55b11?auto=format&fit=crop&q=80&w=400",
      readTime: "4 min read"
    }
  ];

  return (
    <section id="news" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-slate-100/50 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Latest News & Updates</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Stay Updated With Our Latest News
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* 3 cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-md flex flex-col justify-between group transition-all duration-300"
            >
              {/* Card Image header */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                
                {/* floating category tag */}
                <div className="absolute top-4 left-4 bg-[#0B5D5B]/90 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md border border-slate-800">
                  {article.category}
                </div>
              </div>

              {/* Card Content body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Article metadata info */}
                  <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#13B8A6]" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#13B8A6]" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-800 leading-snug mb-3 group-hover:text-[#13B8A6] transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-5 font-sans">
                    {article.summary}
                  </p>
                </div>

                {/* Read more CTA link */}
                <a
                  href="#news"
                  className="inline-flex items-center gap-1.5 text-[#0B5D5B] hover:text-[#13B8A6] text-xs font-bold uppercase tracking-wider transition-colors group/link cursor-pointer"
                >
                  Read More
                  <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
