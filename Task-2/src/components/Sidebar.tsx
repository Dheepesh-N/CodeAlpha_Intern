import React from 'react';
import { LayoutDashboard, Folder, Plus, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface SidebarProps {
  currentView: string; // 'dashboard' or project ID
  projects: Project[];
  onViewChange: (view: string) => void;
  onOpenAddProject: () => void;
}

export default function Sidebar({ currentView, projects, onViewChange, onOpenAddProject }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-gray-200 bg-white p-5 flex flex-col h-[calc(100vh-4rem)] overflow-y-auto shrink-0 select-none">
      {/* Navigation section */}
      <div className="space-y-6 flex-1">
        <div>
          <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Navigation</h2>
          <div className="mt-2 space-y-1">
            <button
              onClick={() => onViewChange('dashboard')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                currentView === 'dashboard'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard className={`h-4.5 w-4.5 ${currentView === 'dashboard' ? 'text-blue-600' : 'text-gray-400'}`} />
              Dashboard
            </button>
          </div>
        </div>

        {/* Projects list */}
        <div>
          <div className="flex items-center justify-between px-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Projects</h2>
            <button
              onClick={onOpenAddProject}
              title="Add a new project"
              className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2 space-y-1">
            {projects.length === 0 ? (
              <p className="px-3 py-2 text-xs text-gray-400 italic">No projects created yet</p>
            ) : (
              projects.map((project) => {
                const isActive = currentView === project.id;
                return (
                  <button
                    key={project.id}
                    onClick={() => onViewChange(project.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors group ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <Folder className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className="truncate text-left" title={project.name}>
                        {project.name}
                      </span>
                    </div>
                    <ChevronRight className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 group-hover:translate-x-0.5 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Footer button */}
      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={onOpenAddProject}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Create Project
        </button>
      </div>
    </aside>
  );
}
