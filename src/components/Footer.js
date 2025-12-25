import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              Abhishek<span className="text-gray-400">.</span>
            </h3>
            <p className="text-sm text-gray-600 mt-2 max-w-sm">
              Frontend & Full-Stack Web Developer building fast,
              modern websites that focus on clarity, performance,
              and real business value.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm">
            <Link href="/about" className="text-gray-600 hover:text-black transition">
              About
            </Link>
            <Link href="/projects" className="text-gray-600 hover:text-black transition">
              Projects
            </Link>
            <Link href="/services" className="text-gray-600 hover:text-black transition">
              Services
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-black transition">
              Contact
            </Link>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Abhishek Bamane. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              Instagram
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
