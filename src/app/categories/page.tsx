import React from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ArrowRight, Layers, PenTool } from "lucide-react";

// Helper to slugify category names
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
};

export default function CategoriesPage() {
  // Extract unique project categories
  const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <main className="bg-black min-h-screen text-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto text-center">
        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
          Categories
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
          Explore our diverse range of projects and specialized services.
        </p>
      </section>

      {/* Project Categories Section */}
      <section className="px-6 md:px-12 py-20 max-w-[1920px] mx-auto border-t border-white/10">
        <div className="flex items-center gap-4 mb-12">
            <Layers className="w-8 h-8 text-orange-500" />
            <h2 className="text-4xl md:text-5xl font-bold">Project Categories</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectCategories.map((category) => {
            // Find a representative image for the category
            const repProject = projects.find((p) => p.category === category);
            
            return (
              <Link
                key={category}
                href={`/category/${slugify(category)}`}
                className="group relative h-[300px] overflow-hidden rounded-3xl border border-white/10 block"
              >
                {repProject && (
                  <Image
                    src={repProject.src}
                    alt={category}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex justify-between items-end">
                    <div>
                        <span className="text-orange-500 text-sm font-medium tracking-widest uppercase mb-2 block">Collection</span>
                        <h3 className="text-3xl font-bold group-hover:text-white transition-colors">{category}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-orange-500 transition-colors">
                        <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Service Categories Section */}
      <section className="px-6 md:px-12 py-20 max-w-[1920px] mx-auto border-t border-white/10 mb-20">
        <div className="flex items-center gap-4 mb-12">
            <PenTool className="w-8 h-8 text-blue-500" />
            <h2 className="text-4xl md:text-5xl font-bold">Our Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group relative h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 block hover:bg-neutral-900 transition-colors"
            >
              <div className="p-8 h-full flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                    <p className="text-gray-400 line-clamp-3">{service.description}</p>
                </div>
                
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 group-hover:text-white transition-colors">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
