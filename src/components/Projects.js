import React from 'react';
export default function Projects(){
  return (
    <section id="projects" className="px-6 md:px-20 py-14 bg-slate-50">
      <h3 className="text-2xl font-bold">Selected Projects</h3>
      <p className="mt-2 text-slate-600 max-w-2xl">A curated selection of our architecture and interiors — click any project for details and drawings.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <article key={i} className="rounded-md overflow-hidden bg-white shadow-sm">
            <div className="h-52 bg-cover bg-center" style={{backgroundImage: 'url(/images/project-placeholder.jpg)'}}></div>
            <div className="p-4">
              <h4 className="font-semibold">Project Title {i + 1}</h4>
              <p className="text-sm text-slate-600 mt-2">Short description — materials, concept and context (replace with real content).</p>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>Residential</span>
                <a href="#" className="underline">Read case</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
