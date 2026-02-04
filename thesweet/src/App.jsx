// src/App.jsx
import { useState } from "react";
import { Calendar, Users, MapPin, Search } from "lucide-react";
import Hotel from "./components/Hotel";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import Reels from "./components/Reels";
import Bar from "./components/Bar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ReviewsSection from "./components/Review";
import GallerySection from "./components/Gallery";
import ProductCard from "./components/ProductCard";
export default function App() {
const [dates, setDates] = useState([null, null]); // [start, end]
  const [guests, setGuests] = useState(1);

  return (
<div 
className="relative"
>
      <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4">
        <button className="rounded-full px-4 py-2 text-sm">
          {/* Menu */}
        </button>
        <div className="font-semibold text-red-600 text-3xl">Secret Suites</div>
        <button className="bg-black text-white rounded-full px-5 py-2 text-sm">
          {/* Login */}
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative flex-1 flex flex-col items-center text-center">
        <p className="text-white mt-4 text-xl">Unforgettable stays await on</p>
        <h1 className="text-[7rem] font-bold leading-none tracking-tight text-white">
          dream stay
        </h1>

        {/* Image */}
        <div className="relative w-full max-w-8xl mt-4 px-6">
          <div className="rounded-3xl md:h-[80vh] overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1596386461350-326ccb383e9f?q=80&w=1713&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Dream Stay"
              className="w-full object-cover"
            />
          </div>

<div className="absolute md:-bottom-8 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-full px-6 py-4 flex items-center gap-6 text-sm w-[90%] max-w-3xl z-50">
      
      {/* City (Fixed) */}
      <div className="flex flex-col">
        <p className="text-gray-500  text-xs">City or Destination</p>
        <p className="font-semibold  text-xs">Gurgaon</p>
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-300"></div>

      {/* Calendar */}
      <div className="flex flex-col items-center">
        <p className="text-gray-500">Booking Dates</p>
        <DatePicker
          selectsRange
          startDate={dates[0]}
          endDate={dates[1]}
          onChange={(update) => setDates(update)}
          placeholderText="Select dates"
          className="font-semibold border-none focus:ring-0 w-10"
        />
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-300"></div>

      {/* Guests */}
      <div className="flex flex-col">
        <p className="text-gray-500 text-xs">Guests & Rooms</p>
        <input
          type="number"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          min="1"
          className="font-semibold border-none focus:ring-0 w-10"
        />
      </div>

      {/* Book Now Button */}
      <button className="ml-auto bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-semibold">
        Book Now
      </button>
    </div>
        </div>
      </main>
    </div>
    <Hotel/>
    <Reels/>
    <ProductCard/>
    <GallerySection/>
    {/* <Testimonials/> */}
    <ReviewsSection/>
    <Footer/>
    {/* <Bar/> */}
</div>
  );
}
