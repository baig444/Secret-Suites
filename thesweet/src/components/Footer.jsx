// src/Footer.jsx
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className=" text-white px-8 py-12 relative">
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* Left: Copyright */}
        <div>
          {/* <p className="text-lg">© 2024 Copyright</p> */}
        </div>

        {/* Right: Tagline + Socials */}
        <div className="max-w-xl">
          <p className="mb-6 text-gray-200 text-xl leading-relaxed">
            Uncover hidden gems, unique stays, and unforgettable experiences.
            With Wonderlust, every journey leads to discovery.
          </p>
          <div className="flex gap-6 text-gray-300 text-lg">
            <a href="#" className="hover:text-white">
              X (Twitter)
            </a>
            <a href="#" className="hover:text-white">
              Facebook
            </a>
            <a href="#" className="hover:text-white">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white">
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex justify-between items-end mt-12">
        <h2 className="ont-semibold text-red-600 text-4xl">Secret Suites</h2>

        {/* Scroll to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className=" border p-3 rounded-full"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
}
