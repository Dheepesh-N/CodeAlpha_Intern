import React from 'react';
import { Layers, CheckSquare } from 'lucide-react';

interface NavbarProps {
  totalProjects: number;
  totalTasks: number;
}

export default function Navbar({ totalProjects, totalTasks }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6 shadow-xs">
      {/* Branding and Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
          <Layers className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight">ProjectCraft</h1>
          <p className="text-xs text-gray-500 font-medium">Simple Project Management</p>
        </div>
      </div>

      {/* Quick stats indicators */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-1.5 text-xs text-gray-600 font-medium border border-gray-100">
          <span>Active Projects:</span>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 font-bold text-blue-700">{totalProjects}</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-1.5 text-xs text-gray-600 font-medium border border-gray-100">
          <CheckSquare className="h-3.5 w-3.5 text-green-600" />
          <span>Total Tasks:</span>
          <span className="rounded-full bg-green-100 px-2 py-0.5 font-bold text-green-700">{totalTasks}</span>
        </div>
      </div>
    </header>
  );
}
