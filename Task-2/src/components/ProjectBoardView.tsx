import React from 'react';
import { ArrowLeft, Plus, Edit, Trash2, ArrowRight, ArrowLeftRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Project, Task, TaskStatus } from '../types';

interface ProjectBoardViewProps {
  project: Project;
  tasks: Task[];
  onBackToDashboard: () => void;
  onOpenAddTask: () => void;
  onOpenEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
}

export default function ProjectBoardView({
  project,
  tasks,
  onBackToDashboard,
  onOpenAddTask,
  onOpenEditTask,
  onDeleteTask,
  onUpdateTaskStatus,
}: ProjectBoardViewProps) {
  // Filter tasks belonging only to this project
  const projectTasks = tasks.filter((t) => t.projectId === project.id);

  const todoTasks = projectTasks.filter((t) => t.status === 'TODO');
  const inProgressTasks = projectTasks.filter((t) => t.status === 'IN_PROGRESS');
  const doneTasks = projectTasks.filter((t) => t.status === 'DONE');

  // Helper to change status to the next/prev column
  const moveTask = (task: Task, direction: 'forward' | 'backward') => {
    let nextStatus: TaskStatus;
    if (task.status === 'TODO') {
      nextStatus = 'IN_PROGRESS';
    } else if (task.status === 'IN_PROGRESS') {
      nextStatus = direction === 'forward' ? 'DONE' : 'TODO';
    } else {
      nextStatus = 'IN_PROGRESS';
    }
    onUpdateTaskStatus(task.id, nextStatus);
  };

  // Render a column of the board
  const renderColumn = (
    title: string,
    tasksList: Task[],
    statusType: TaskStatus,
    bgColorClass: string,
    badgeColorClass: string,
    icon: React.ReactNode
  ) => {
    return (
      <div className="flex flex-col rounded-2xl bg-gray-50 border border-gray-100 p-4 h-[calc(100vh-18rem)] min-h-[400px]">
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200/50">
          <div className="flex items-center gap-2">
            {icon}
            <h4 className="font-bold text-gray-900 text-sm tracking-tight">{title}</h4>
            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badgeColorClass}`}>
              {tasksList.length}
            </span>
          </div>
        </div>

        {/* Tasks Container */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
          {tasksList.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-200 rounded-xl text-center p-4">
              <p className="text-xs text-gray-400 italic font-medium">No tasks yet</p>
            </div>
          ) : (
            tasksList.map((task) => (
              <div
                key={task.id}
                className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between gap-4"
              >
                {/* Title and Description */}
                <div>
                  <h5 className="font-semibold text-gray-900 text-sm leading-snug break-words">
                    {task.title}
                  </h5>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed break-words whitespace-pre-wrap">
                    {task.description || 'No description provided.'}
                  </p>
                </div>

                {/* Controls and Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100/60">
                  {/* Edit/Delete Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onOpenEditTask(task)}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                      title="Edit task"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete the task "${task.title}"?`)) {
                          onDeleteTask(task.id);
                        }
                      }}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                      title="Delete task"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Move Status Controls */}
                  <div className="flex items-center gap-1.5">
                    {/* Backward button (if not TODO) */}
                    {statusType !== 'TODO' && (
                      <button
                        onClick={() => moveTask(task, 'backward')}
                        className="flex items-center justify-center rounded-lg border border-gray-200 bg-white p-1 text-gray-500 hover:bg-gray-50 transition-colors shadow-2xs"
                        title="Move to previous column"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {/* Quick status indicator details */}
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider select-none px-1">
                      {statusType === 'TODO' ? 'To Do' : statusType === 'IN_PROGRESS' ? 'Active' : 'Done'}
                    </span>

                    {/* Forward button (if not DONE) */}
                    {statusType !== 'DONE' && (
                      <button
                        onClick={() => moveTask(task, 'forward')}
                        className="flex items-center justify-center rounded-lg border border-gray-200 bg-white p-1 text-gray-500 hover:bg-gray-50 transition-colors shadow-2xs"
                        title="Move to next column"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Navigation breadcrumb & Action Headers */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-gray-200/60">
        <div className="flex flex-col gap-1">
          {/* Breadcrumb back */}
          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors w-fit cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-1">{project.name}</h2>
          <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
            {project.description || 'No description provided for this board.'}
          </p>
        </div>

        <button
          onClick={onOpenAddTask}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4.5 w-4.5" />
          Add New Task
        </button>
      </div>

      {/* Kanban Board 3-column Layout */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* TO DO Column */}
        {renderColumn(
          'To Do',
          todoTasks,
          'TODO',
          'bg-amber-50/40',
          'bg-amber-100 text-amber-800',
          <Circle className="h-4 w-4 text-amber-500" />
        )}

        {/* IN PROGRESS Column */}
        {renderColumn(
          'In Progress',
          inProgressTasks,
          'IN_PROGRESS',
          'bg-blue-50/40',
          'bg-blue-100 text-blue-800',
          <Clock className="h-4 w-4 text-blue-500 animate-pulse" />
        )}

        {/* DONE Column */}
        {renderColumn(
          'Done',
          doneTasks,
          'DONE',
          'bg-emerald-50/40',
          'bg-emerald-100 text-emerald-800',
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        )}
      </div>
    </div>
  );
}
