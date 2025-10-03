import React from 'react';
export default function Awards(){
  return (
    <section id="awards" className="px-6 md:px-20 py-14">
      <h3 className="text-2xl font-bold">Awards & Recognition</h3>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-700">
        <div className="p-4 border rounded">Local Design Award — 2024</div>
        <div className="p-4 border rounded">Sustainable Building Award — 2023</div>
        <div className="p-4 border rounded">Best Use of Timber — 2022</div>
      </div>
    </section>
  );
}
