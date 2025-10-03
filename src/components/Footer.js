import React from 'react';
export default function Footer(){
  return (
    <footer className="px-6 md:px-20 py-8 text-sm text-slate-600">
      <div className="flex flex-col md:flex-row md:justify-between items-start gap-6">
        <div>
          <div className="font-bold">SaidPiece</div>
          <div className="mt-2">Architecture • Interiors • Heritage</div>
        </div>
        <div className="space-y-1">
          <div>© SaidPiece 2025</div>
          <div className="text-xs text-slate-500">Designed for Bhutanese climate, materials and culture.</div>
        </div>
      </div>
    </footer>
  );
}
