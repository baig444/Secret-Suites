// TestimonialSection.js
import React, { useState } from 'react';

const testimonials = [
  {
    id: 1,
    quote: "Formark took our vision and turned it into something even better than we imagined. Every detail felt thoughtful, and the team was incredibly easy to work with from start to finish.",
    author: "Eman Rhodes",
    location: "Melbourne, Australia",
    year: "2024",
    image: "https://plus.unsplash.com/premium_photo-1661676056771-f6c2711249e0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replace with an actual image URL
    projectImage: "https://plus.unsplash.com/premium_photo-1675745329378-5573c360f69f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replace with an actual image URL
    projectImage2: "https://plus.unsplash.com/premium_photo-1687960116553-52e1b0cbb071?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replace with an actual image URL
  },
  // Add more testimonials here with unique IDs and content
  {
    id: 2,
    quote: "Working with Formark was a seamless experience. They are professional, creative, and truly passionate about their work. The final result exceeded all our expectations.",
    author: "Jane Doe",
    location: "Sydney, Australia",
    year: "2023",
    image: "https://example.com/jane-doe-profile.png", // Replace with an actual image URL
    projectImage: "https://example.com/project-image-3.jpg", // Replace with an actual image URL
    projectImage2: "https://example.com/project-image-4.jpg", // Replace with an actual image URL
  },
];

const Testimonials = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const handleNext = () => {
    setCurrentTestimonialIndex((prevIndex) => 
      (prevIndex + 1) % testimonials.length
    );
  };

  const handlePrev = () => {
    setCurrentTestimonialIndex((prevIndex) => 
      (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentTestimonialIndex];

  return (
    <div className=" text-white h-[80vh] p-8 lg:p-16 flex flex-col lg:flex-row">
      
      {/* Testimonial Text Section */}
      <div className="lg:w-1/2 pr-8 flex flex-col justify-start">
        <div className="text-sm uppercase tracking-widest mb-4"># Testimonials-</div>
        <h1 className="text-4xl lg:text-5xl font-bold mb-8">
          Designed Together,<br />Trusted Forever
        </h1>
        <div className="flex items-center mb-8">
          <img 
            src={currentTestimonial.image} 
            alt={currentTestimonial.author} 
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
        </div>
        <p className="text-xl lg:text-2xl leading-relaxed max-w-lg mb-8">
          {currentTestimonial.quote}
        </p>
        <span className="text-lg font-semibold">{currentTestimonial.author}</span>
      </div>

      {/* Image Gallery and Navigation */}
      <div className="lg:w-1/2 flex flex-col lg:flex-row relative mt-8 lg:mt-0">
        
        {/* Navigation Arrows */}
        <div className="absolute top-0 right-0 flex space-x-4 mb-4 lg:mb-0 z-10">
          <button 
            onClick={handlePrev} 
            className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full transition-colors hover:bg-white hover:text-black focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button 
            onClick={handleNext} 
            className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full transition-colors hover:bg-white hover:text-black focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* Project Images */}
        <div className="flex flex-col lg:flex-row w-full lg:h-screen lg:space-x-4">
          <div className="w-full lg:w-2/3 h-96 lg:h-full relative overflow-hidden">
            <img 
              src={currentTestimonial.projectImage} 
              alt="Project" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 text-white text-lg drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              [{currentTestimonial.location}]
            </div>
          </div>
          <div className="w-full lg:w-1/3 h-96 lg:h-full relative overflow-hidden mt-4 lg:mt-0">
            <img 
              src={currentTestimonial.projectImage2} 
              alt="Project" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 text-white text-lg drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              [{currentTestimonial.year}]
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;