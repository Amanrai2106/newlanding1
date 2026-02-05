import React from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CategoryFilter from "@/components/CategoryFilter";

// Function to generate slug from category name
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
};

// Helper to get category name from slug
const getCategoryFromSlug = (slug: string) => {
  const normalizedSlug = slug.toLowerCase();
  const project = projects.find(p => slugify(p.category) === normalizedSlug);
  return project ? project.category : null;
};

export async function generateStaticParams() {
  const uniqueCategories = Array.from(new Set(projects.map((p) => p.category)));
  
  return uniqueCategories.map((category) => ({
    slug: slugify(category),
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = getCategoryFromSlug(slug);

  if (!categoryName) {
    notFound();
  }

  const categoryProjects = projects.filter((p) => p.category === categoryName);

  return (
    <main className="bg-black min-h-screen text-white">
      <Nav />
      
      {/* Header */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto">
        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
          {categoryName}
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl">
          Explore our curated selection of projects in the {categoryName} sector.
        </p>
      </section>

      {/* Projects Grid with Filter */}
      <section className="px-6 md:px-12 pb-32 max-w-[1920px] mx-auto">
        <CategoryFilter projects={categoryProjects} />
      </section>

      <Footer />
    </main>
  );
}
