
import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Awards from './components/Awards';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function SaidPieceSite(){
  return (
    <main className="min-h-screen">
      <header className="w-full border-b py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-900 text-white flex items-center justify-center rounded-md font-bold">SP</div>
          <div>
            <h1 className="text-lg font-bold">SaidPiece</h1>
            <p className="text-xs text-slate-500">Bhutanese Architecture & Design</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#studio" className="hover:underline">Studio</a>
          <a href="#awards" className="hover:underline">Awards</a>
          <a href="#contact" className="btn-outline">Contact</a>
        </nav>
      </header>

      <Hero />
      <About />
      <Projects />
      <Awards />
      <Contact />
      <Footer />
    </main>
  );
}
