const reviews = [
  {
    text: "The pool area is a dream. We spent hours there just reading and listening to the wind.",
    name: "Alex P.",
    date: "October 2025",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "Luxury without pretense — that’s Solara. Every moment here felt private, personal, and beautifully curated.",
    name: "Olivia R.",
    date: "September 2025",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    text: "Solara feels like a retreat designed by someone who truly understands relaxation. We’ll definitely be back.",
    name: "Hannah J.",
    date: "July 2025",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    text: "From the first message to check-out, everything was seamless. Elena’s hospitality made the whole experience special.",
    name: "Samir K.",
    date: "June 2025",
    img: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    text: "Perfect for our small family getaway. The kids loved the foosball room while we enjoyed the terrace sunsets.",
    name: "The Ng Family",
    date: "May 2025",
    img: "https://randomuser.me/api/portraits/lego/2.jpg",
  },
  {
    text: "We’ve stayed in many villas, but Solara stands out for its warmth and balance. It feels like a home, not a rental.",
    name: "Evelyn S.",
    date: "May 2025",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
  },
]

export default function ReviewsSection() {
  return (
    <section className="py-24">
      <div className="max-w-8xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest text-gray-400 mb-4">● REVIEWS</p>
          <h2 className="text-5xl font-light text-white leading-tighter">
            What our guests <br /> are saying
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl p-6 "
            >
              {/* Stars */}
              <div className="flex gap-1 text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              {/* Text */}
              <p className="text-white text-xl leading-tight font-light mb-6">
                “{review.text}”
              </p>

              {/* User */}
              <div className="flex items-center gap-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-lg font-medium text-white">
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
