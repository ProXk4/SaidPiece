import React from 'react';
export default function About(){
  return (
    <section id="studio" className="px-6 md:px-20 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold">About SaidPiece</h3>
          <p className="mt-4 text-slate-600">SaidPiece is a Bhutanese architecture studio focused on sustainable, place-based design. We combine vernacular materials, local building knowledge and modern techniques to design homes, public buildings and hospitality projects that feel natural to Bhutan’s landscape and culture.</p>

          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-slate-700">
            <li><strong>Founded:</strong> 2025</li>
            <li><strong>Practice:</strong> Architecture, Interiors, Conservation</li>
            <li><strong>Region:</strong> Bhutan & Himalaya</li>
            <li><strong>Team:</strong> Multi-disciplinary</li>
          </ul>

          <div className="mt-6">
            <a href="#contact" className="px-4 py-2 bg-black text-white rounded-md text-sm">Start a project</a>
          </div>
        </div>

        <div className="space-y-4">
          <img src="/images/about-1.jpg" alt="SaidPiece project" className="w-full rounded-md shadow-sm object-cover h-48 w-full" />
          <img src="/images/about-2.jpg" alt="craft" className="w-full rounded-md shadow-sm object-cover h-48 w-full" />
        </div>
      </div>
    </section>
  );
}
