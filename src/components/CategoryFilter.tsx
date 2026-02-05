"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  description: string;
  src: string;
  category: string;
  subcategory: string;
}

interface CategoryFilterProps {
  projects: Project[];
}

const CategoryFilter = ({ projects }: CategoryFilterProps) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");

  // Extract unique subcategories
  const subcategories = ["All", ...Array.from(new Set(projects.map((p) => p.subcategory)))];

  // Filter projects based on selection
  const filteredProjects =
    selectedSubcategory === "All"
      ? projects
      : projects.filter((p) => p.subcategory === selectedSubcategory);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-4 mb-16">
        {subcategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubcategory(sub)}
            className={`px-6 py-3 rounded-full text-lg font-medium transition-all duration-300 border ${
              selectedSubcategory === sub
                ? "bg-white text-black border-white"
                : "bg-transparent text-gray-400 border-white/20 hover:border-white/50 hover:text-white"
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group block relative"
              >
                <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden rounded-3xl mb-6">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

                  {/* Overlay details */}
                  <div className="absolute top-6 right-6 z-10">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md group-hover:bg-white group-hover:text-black transition-colors duration-300">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-orange-500 uppercase tracking-widest">
                      {project.subcategory}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold group-hover:text-gray-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-lg line-clamp-2 max-w-xl">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-gray-500">
              No projects found in this subcategory.
          </div>
      )}
    </div>
  );
};

export default CategoryFilter;
