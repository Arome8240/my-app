import React from 'react'

export default function Banner() {
//     const slides = [
//     {
//       image: "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1600&q=80",
//       title: "Empower Your Digital Experience",
//       subtitle: "We build modern, scalable web solutions that transform businesses.",
//       buttonText: "Get Started",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
//       title: "Innovation Meets Simplicity",
//       subtitle: "Join thousands of brands leveraging our creative solutions.",
//       buttonText: "Learn More",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
//       title: "Your Vision, Our Code",
//       subtitle: "Let’s build something amazing together.",
//       buttonText: "Contact Us",
//     },
//   ];

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     arrows: false,
//   };
  
  return (
     <div className="w-480 h-200 relative bg-amber-500">
          <div  className="relative">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">    
              </h2>
              <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-2xl">  
              </p>
              
            </div>
          </div>
    </div>
  )
};
