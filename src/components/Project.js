"use client";

import { motion } from "framer-motion";

export default function Project() {
  const projects = [
    {
      id: 1,
      title: "The Nibbles",
      type: "Shopify",
      description:
        "High-conversion Shopify store with custom UI and performance optimization.",
      image: "/images/projects/nibbles.jpg",
      link: "https://thenibbles.shop/",
    },
    {
      id: 2,
      title: "Eclat Maison",
      type: "Shopify",
      description:
        "Luxury perfume brand store built on Shopify with a clean, modern design.",
      image: "/images/projects/eclat.jpg",
      link: "https://www.eclatmaison.in/",
    },
    {
      id: 3,
      title: "Real Estate Website",
      type: "WordPress",
      description:
        "SEO-friendly real estate website built with WordPress and optimized layout.",
      image: "/images/projects/realestate.jpg",
      link: "#",
    },
    {
      id: 4,
      title: "Vinodha",
      type: "Framer",
      description:
        "Minimal real estate website built using Framer with smooth interactions.",
      image: "/images/projects/vinodha.jpg",
      link: "https://vinodha.framer.website/",
    },
    {
      id: 5,
      title: "Portfolio Website",
      type: "Next.js",
      description:
        "Modern portfolio website built using Next.js and Tailwind CSS.",
      image: "/images/projects/portfolio.jpg",
      link: "#",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Selected Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A curated set of real-world projects across Shopify, WordPress,
            Framer, and Next.js.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-4 left-4 text-xs font-medium bg-black text-white px-3 py-1 rounded-full">
                  {project.type}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
