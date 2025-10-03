import React from 'react';
export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="h-[60vh] md:h-[72vh] flex items-center justify-center bg-cover bg-center" style={{backgroundImage: 'url(/images/hero-placeholder.jpg)'}}>
        <div className="backdrop-brightness-50 px-6 py-10 rounded-md text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">SaidPiece — Architecture rooted in Bhutan</h2>
          <p className="mt-4 text-white max-w-2xl mx-auto text-sm md:text-base">We blend traditional Bhutanese craft, climate-smart building and contemporary form to create places that last.</p>
          <div className="mt-6 flex justify-center gap-3">
            <a href="#projects" className="px-4 py-2 bg-white rounded-md text-sm font-medium">Explore projects</a>
            <a href="#contact" className="px-4 py-2 border border-white rounded-md text-sm text-white">Work with us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
