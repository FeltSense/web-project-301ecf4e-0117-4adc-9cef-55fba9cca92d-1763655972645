import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center text-center p-4">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544465598-f5dd578e5800?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-white max-w-4xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
          Discover Timeless Elegance
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl font-light opacity-90 max-w-2xl mx-auto">
          Experience the epitome of style with our exclusive collections.
        </p>
        <button className="mt-8 px-8 py-3 bg-white text-black font-semibold text-lg rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300 ease-in-out transform hover:scale-105">
          Shop the Collection
        </button>
      </div>
    </section>
  );
};

export default Hero;
