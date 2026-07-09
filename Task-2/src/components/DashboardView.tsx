import React from 'react';
import { Folder, Plus, Calendar, CheckSquare, Trash2, ArrowRight, BarChart3 } from 'lucide-react';
import { Project, Task } from '../types';

interface DashboardViewProps {
  projects: Project[];
  tasks: Task[];
  onViewProject: (projectId: string) => void;
  onOpenAddProject: () => void;
  onDeleteProject: (projectId: string) => void;
}

export default function DashboardView({
  projects,
  tasks,
  onViewProject,
  onOpenAddProject,
  onDeleteProject,
}: DashboardViewProps) {
  // Compute Stats
  const totalProjects = projects.length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'DONE').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Welcome header with stats */}
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Workspace Dashboard</h2>
          <p className="text-sm text-gray-500">
            Welcome to your simple, lightweight workspace. Track progress, manage tasks, and organize files.
          </p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
        {/* Total Projects Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Folder className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Total Projects</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-0.5">{totalProjects}</h3>
          </div>
        </div>

        {/* Total Tasks Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <CheckSquare className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Total Tasks</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-0.5">{totalTasks}</h3>
          </div>
        </div>

        {/* Pending Tasks Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Active Tasks</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-0.5">{pendingTasks}</h3>
          </div>
        </div>

        {/* Completion Rate Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <span className="text-lg font-black">{completionRate}%</span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Completion</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-0.5">Finished</h3>
          </div>
        </div>
      </div>

      {/* Projects Grid Section */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-gray-900">Your Projects</h3>
          <button
            onClick={onOpenAddProject}
            className="flex items-center gap-2 rounded-lg bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100 active:bg-blue-200 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectTasks = tasks.filter((t) => t.projectId === project.id);
            const totalProjTasks = projectTasks.length;
            const completedProjTasks = projectTasks.filter((t) => t.status === 'DONE').length;
            const projProgress = totalProjTasks > 0 ? Math.round((completedProjTasks / totalProjTasks) * 100) : 0;

            return (
              <div
                key={project.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-xs hover:shadow-md hover:border-gray-300 transition-all duration-200"
              >
                {/* Project Info */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 group-hover:bg-blue-100 transition-colors">
                      <Folder className="h-5 w-5" />
                    </div>
                    {/* Delete action */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Are you sure you want to delete "${project.name}" and all of its tasks?`)) {
                          onDeleteProject(project.id);
                        }
                      }}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <h4 className="mt-4 text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1" title={project.name}>
                    {project.name}
                  </h4>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-3 leading-relaxed">
                    {project.description || 'No description provided.'}
                  </p>
                </div>

                {/* Progress bar and Meta */}
                <div className="mt-6 space-y-4">
                  {/* Progress Indicator */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-1.5">
                      <span>Progress</span>
                      <span>
                        {completedProjTasks}/{totalProjTasks} Tasks Done ({projProgress}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all duration-300"
                        style={{ width: `${projProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-xs text-gray-400">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{project.createdAt}</span>
                    </div>

                    <button
                      onClick={() => onViewProject(project.id)}
                      className="flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      Open Board
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* "+ Create Project" button card */}
          <button
            onClick={onOpenAddProject}
            className="flex flex-col items-center justify-center min-h-[220px] rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-6 text-center hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 cursor-pointer group"
          >
            <div className="rounded-full bg-white p-3 text-gray-400 shadow-2xs group-hover:scale-105 transition-transform">
              <Plus className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="mt-4 text-sm font-bold text-gray-900">Create New Project</h4>
            <p className="mt-1 text-xs text-gray-500 max-w-[200px]">
              Add a new workspace board to manage tasks, collaborate, and track status.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
