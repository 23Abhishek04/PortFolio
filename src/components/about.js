"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            I’m a <strong>Frontend & Full-Stack Web Developer</strong> focused on
            building clean, fast, and scalable web experiences.
            I specialize in modern JavaScript frameworks and
            design systems that convert users into customers.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            I don’t just build websites — I solve business problems.
            My approach is simple: clarity in design, performance
            in code, and usability first.
          </p>

          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 text-sm bg-gray-100 rounded-full">
              Next.js
            </span>
            <span className="px-4 py-2 text-sm bg-gray-100 rounded-full">
              Tailwind CSS
            </span>
            <span className="px-4 py-2 text-sm bg-gray-100 rounded-full">
              React
            </span>
            <span className="px-4 py-2 text-sm bg-gray-100 rounded-full">
              Shopify
            </span>
          </div>
        </motion.div>

        {/* Right Visual Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h3 className="text-xl font-semibold mb-4">
              What I Bring
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>✔ Responsive & performance-first UI</li>
              <li>✔ Clean, maintainable code</li>
              <li>✔ SEO-friendly structure</li>
              <li>✔ Real-world project experience</li>
              <li>✔ Client-focused development</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
