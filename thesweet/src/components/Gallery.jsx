const images = [
 "./red1.jpeg",
 "./red2.jpeg",
 "./red3.jpeg",
 "./red4.jpeg",
 "./red5.jpeg",
 "./red6.jpeg",
 "./red7.jpeg",
 "./red8.jpeg",
 "./red9.jpeg",
 "./red10.jpeg",
 "./red11.jpeg",
 "./red12.jpeg",
 "./red13.jpeg",
 "./red14.jpeg",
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
                  src={`${img}`}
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
