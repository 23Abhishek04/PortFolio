"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />

      <div className="relative max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-6">
            Building modern, high-performance websites
            that drive real results.
          </h1>

          <p className="text-gray-600 text-lg max-w-xl mb-8">
            I’m <span className="font-medium text-black">Abhishek Bamane</span>, a
            Frontend & Full-Stack Web Developer specializing in
            <span className="font-medium text-black">
              {" "}Next.js, Shopify, WordPress, and Framer
            </span>.
            I help businesses turn ideas into fast, scalable digital products.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
            >
              View Projects
            </Link>

            <Link
              href="/contact"
              className="px-6 py-3 border border-gray-300 rounded-md hover:border-black transition"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <Image
              src="/images/profile.jpg"
              alt="Abhishek Bamane"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
