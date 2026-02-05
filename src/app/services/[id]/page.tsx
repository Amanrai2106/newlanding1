'use client';

import React, { use, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { services } from '@/data/services';
import { detailedServices } from '@/data/detailedServices';
import ServiceFilter from '@/components/ServiceFilter';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';

export default function ServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const service = services.find((s) => s.id === Number(id));

  if (!service) {
    notFound();
  }

  const categoryServices = detailedServices.filter(s => s.category === service.title);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const titleY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div ref={containerRef} className="bg-black min-h-screen text-white selection:bg-orange-500/30 overflow-x-hidden">
      <Nav />
      
      {/* Abstract Background Animation */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-orange-500/5 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
      </div>

      <main className="relative z-10 pt-32 pb-20">
        <div className="w-full mx-auto px-6 md:px-12">
          
          {/* Hero Section */}
          <motion.div 
            className="min-h-[60vh] flex flex-col justify-center mb-20 border-b border-white/10 pb-20 relative"
            style={{ opacity }}
          >
            <div className="flex flex-col md:flex-row gap-10 items-start justify-between">
                <div className="max-w-5xl">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
                        {service.title}
                      </h1>
                    </motion.div>
                    
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-xl md:text-3xl text-gray-400 max-w-3xl leading-relaxed font-light"
                    >
                      {service.description}
                    </motion.p>
                </div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                  className="hidden md:flex flex-col items-center gap-4"
                >
                    <div className="w-32 h-32 rounded-full border border-orange-500/20 flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full border-t border-orange-500 animate-spin-slow" />
                        <span className="text-4xl font-bold font-mono text-orange-500">0{service.id}</span>
                    </div>
                    <span className="text-xs uppercase tracking-widest text-gray-500">Service ID</span>
                </motion.div>
            </div>
          </motion.div>

          {/* Services Filter Grid */}
          <div className="mb-32">
             <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold mb-12 text-orange-500 uppercase tracking-widest flex items-center gap-4"
              >
                <span className="w-8 h-[1px] bg-orange-500"></span>
                Explore Our Solutions
              </motion.h2>
              
             <ServiceFilter services={categoryServices} subcategories={service.details} />
          </div>

          {/* CTA Section */}
          <div className="relative">
              <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-neutral-900 to-black rounded-[2rem] p-10 md:p-20 border border-white/10 relative overflow-hidden group hover:border-orange-500/30 transition-colors duration-500 text-center"
              >
                  <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 blur-[120px] rounded-full pointer-events-none group-hover:bg-orange-600/20 transition-colors duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none"></div>
                  
                  <div className="relative z-10 max-w-4xl mx-auto">
                      <h3 className="text-4xl md:text-5xl font-bold mb-8">Ready to transform your space?</h3>
                      <p className="text-gray-400 mb-12 text-xl leading-relaxed">
                          Let&apos;s collaborate to bring the vision of {service.title.toLowerCase()} to life with precision and creativity.
                      </p>
                      
                      <div className="flex flex-col md:flex-row gap-6 justify-center">
                          <Button href="/contact" variant="outline" className="px-12 py-6 text-lg">
                              Book Consultation
                          </Button>
                      </div>
                  </div>
              </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

