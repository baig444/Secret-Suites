const images = [
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d5c",
  "https://images.unsplash.com/photo-1505692794403-35b8f27f1d07",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d5c",
  "https://images.unsplash.com/photo-1505692794403-35b8f27f1d07",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d5c",
  "https://images.unsplash.com/photo-1505692794403-35b8f27f1d07",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d5c",
]

export default function GallerySection() {
  return (
    <section className="pt-10">
        <h1 className="text-center text-5xl py-10 text-white">Discover every
corner of Secret Suites</h1>
      <div className="max-w-8xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[300px]">
          
          {images.map((img, i) => {
            const isCenterColumn = i % 3 === 2

            return (
              <div
                key={i}
                className={`overflow-hidden ${
                  isCenterColumn ? "row-span-2" : ""
                }`}
              >
                <img
                  src={`./room1.jpg`}
                  alt=""
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}
