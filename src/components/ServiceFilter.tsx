"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DetailedService } from "@/data/detailedServices";

interface ServiceFilterProps {
  services: DetailedService[];
  subcategories: string[];
}

const ServiceFilter = ({ services, subcategories }: ServiceFilterProps) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");

  // Filter services based on selection
  const filteredServices =
    selectedSubcategory === "All"
      ? services
      : services.filter((s) => s.subcategory === selectedSubcategory);

  const allSubcategories = ["All", ...subcategories];

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-4 mb-16">
        {allSubcategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubcategory(sub)}
            className={`px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 border ${
              selectedSubcategory === sub
                ? "bg-white text-black border-white"
                : "bg-transparent text-gray-400 border-white/20 hover:border-white/50 hover:text-white"
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative"
            >
              <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-3xl mb-6 border border-white/10 bg-neutral-900">
                <Image
                  src={service.src}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                {/* Overlay details */}
                <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                  <span className="text-orange-500 text-xs font-medium tracking-widest uppercase mb-2 block">
                    {service.subcategory}
                  </span>
                  <div className="flex justify-between items-end">
                    <h3 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                        {service.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-orange-500 group-hover:text-black transition-colors duration-300">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredServices.length === 0 && (
          <div className="text-center py-20 text-gray-500 border border-dashed border-white/10 rounded-3xl">
              <p className="text-xl mb-2">No projects found in this category yet.</p>
              <p className="text-sm">We are working on adding more showcase items.</p>
          </div>
      )}
    </div>
  );
};

export default ServiceFilter;
