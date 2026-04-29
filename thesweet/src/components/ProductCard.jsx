import { Heart, ArrowUpRight } from "lucide-react"
import { useState } from "react"

const images = [
  "./red1.jpeg",
  "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6",
  "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
]

export default function ProductCard() {
  const [active, setActive] = useState(0)

  return (
    <div className="grid grid-cols-3 gap-3 my-10 mx-5">
    <div className=" bg-[#ffffff16] backdrop-blur-3xl overflow-hidden shadow-sm">
      
      {/* Image Area */}
      <div className="relative h-[430px] py-1">
        <img
          src={'./red4.jpeg'}
          alt="shoe"
          className="w-full h-full object-cover px-1"
        />


        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <span
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition ${
                i === active ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="py-2 px-2 rounded-3xl relative z-10">
        <h3 className="text-xl font-medium text-white tracking-wider">
          Crimson Cabana
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-white">₹2500</p>

          <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </div>
            <div className=" bg-[#ffffff16] backdrop-blur-3xl overflow-hidden shadow-sm ">
      
      {/* Image Area */}
      <div className="relative h-[430px] py-1">
        <img
          src={'./red7.jpeg'}
          alt="shoe"
          className="w-full h-full object-cover px-1"
        />


        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <span
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition ${
                i === active ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="py-2 px-2 rounded-3xl relative z-10">
        <h3 className="text-xl font-medium text-white tracking-wider">
          Red Atelier
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-white">₹3500</p>

          <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </div>
            <div className=" bg-[#ffffff16] backdrop-blur-3xl overflow-hidden shadow-sm">
      
      {/* Image Area */}
      <div className="relative h-[430px] py-1">
        <img
          src={'./red10.jpeg'}
          alt="shoe"
          className="w-full h-full object-cover px-1"
        />


        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <span
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition ${
                i === active ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="py-2 px-2 rounded-3xl relative z-10">
        <h3 className="text-xl font-medium tracking-wider text-white">
          Red Velvet
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-white">₹3500</p>

          <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}
