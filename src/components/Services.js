"use client";

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Shopify Development",
      description:
        "Custom Shopify stores focused on conversion, performance, and clean UI. From theme customization to full store setup.",
    },
    {
      id: 2,
      title: "WordPress Websites",
      description:
        "Fast, SEO-friendly WordPress websites for businesses and professionals with easy content management.",
    },
    {
      id: 3,
      title: "Framer Websites",
      description:
        "Modern, visually polished websites built with Framer — ideal for landing pages and brand sites.",
    },
    {
      id: 4,
      title: "Next.js Development",
      description:
        "High-performance, scalable websites and web apps using Next.js and Tailwind CSS.",
    },
    {
      id: 5,
      title: "UI Optimization & Responsiveness",
      description:
        "Improving existing websites for better responsiveness, speed, and overall user experience.",
    },
    {
      id: 6,
      title: "Website Redesign",
      description:
        "Redesigning outdated websites into modern, clean, and professional digital experiences.",
    },
  ];

  return (
    <section className="py-20 bg-white">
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
            Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            I help businesses and individuals build fast, modern, and reliable
            websites that actually serve a purpose.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="border border-gray-200 rounded-xl p-8 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
