// src/HotelDetail.jsx
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Hotel() {
  return (
    <div className="min-h-[80vh] flex flex-col md:flex-row p-6 gap-10 md:pt-24"
    >
      {/* Left: Image with Booking Card */}
      <div className="relative flex-1 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
          alt="Hotel"
          className="w-full h-full object-cover"
        />

        {/* Booking Card */}

      </div>

      {/* Right: Details */}
      <div className="flex-1 flex flex-col justify-between">
        {/* Top Navigation */}
        {/* <div className="flex gap-3 mb-6">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div> */}

        {/* Location & Description */}
        <h1 className="text-3xl font-semibold mb-3 text-white">Gurgaon, Haryana</h1>
        <p className="text-white mb-6 text-xl">
          This newly built one bedroom apartment is your sanctuary away from home. 
          You may enjoy the weekly firework of Darling Harbour from your own balcony.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["Tiny Homes", "Camping", "Beautiful views", "Amazing Pools", "12+"].map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Thumbnails */}
        <div className="flex gap-4 mt-auto">
          <div className="w-28 h-28 rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=600&q=80"
              alt="Room"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-28 h-28 rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
              alt="Sofa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
