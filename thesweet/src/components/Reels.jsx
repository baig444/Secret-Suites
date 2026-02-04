import React from 'react'

const Reels = () => {
  return (
<div className='my-16 px-5'>
    {/* <h1 className='text-red-600 font-bold text-5xl text-center py-10 font-[Marco]'>The Crew</h1> */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
     <div className='bg-white h-[500px]'>
        <video autoPlay muted loop src="./prashant.mp4" alt="" className='h-full w-full object-cover' />
     </div>
          <div className='bg-white h-[500px]'>
        <video autoPlay muted loop className='h-full w-full object-cover' src="./intro.mp4" alt="" />
     </div>

          <div className='bg-white h-[500px]'>
        <video autoPlay muted loop className='h-full w-full object-cover' src="./intro2.mp4" alt="" />
     </div>
               <div className='bg-white h-[500px]'>
        <video autoPlay muted loop className='h-full w-full object-cover' src="./intro3.mp4" alt="" />
     </div>
               {/* <div className='bg-white h-[500px]'>
        <video autoPlay muted loop className='h-full w-full object-cover' src="https://www.pexels.com/download/video/4069480/" alt="" />
     </div> */}
    </div>
</div>
  )
}

export default Reels


// import { StickyCard002 } from "./ui/skiper-ui/skiper17";

// const cards = [
//   {
//     id: 1,
//     image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
//     alt: "Description 1",
//   },
//   {
//     id: 2,
//     image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
//     alt: "Description 2",
//   },
//     {
//     id: 3,
//     image: "https://images.pexels.com/photos/14024957/pexels-photo-14024957.jpeg",
//     alt: "Description 2",
//   },
//     {
//     id: 4,
//     image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
//     alt: "Description 2",
//   },
//     {
//     id: 5,
//     image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
//     alt: "Description 2",
//   },
//   // Add more cards as needed
// ];

// const Reels = () => {
//   return (
//     <div className="h-screen bg-black w-full">
//       <StickyCard002 cards={cards} />
//     </div>
//   );
// };


// export default Reels