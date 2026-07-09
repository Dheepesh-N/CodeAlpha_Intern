import React, { useState, useEffect } from 'react';
import { Project, Task, TaskStatus } from './types';
import { INITIAL_PROJECTS, INITIAL_TASKS } from './initialData';

// Component imports
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ProjectBoardView from './components/ProjectBoardView';
import ProjectDialog from './components/ProjectDialog';
import TaskDialog from './components/TaskDialog';

export default function App() {
  // -------------------------------------------------------------
  // 1. STATE INITIALIZATION (using localStorage if present)
  // -------------------------------------------------------------
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('pm_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved projects, resetting to defaults.', e);
      }
    }
    return INITIAL_PROJECTS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('pm_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved tasks, resetting to defaults.', e);
      }
    }
    return INITIAL_TASKS;
  });

  // Navigation state: 'dashboard' or the selected Project ID (e.g. 'p1', 'p2')
  const [currentView, setCurrentView] = useState<string>('dashboard');

  // Modal open/close controls
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  // -------------------------------------------------------------
  // 2. PERSISTENCE EFFECT (auto-save to localStorage on change)
  // -------------------------------------------------------------
  useEffect(() => {
    localStorage.setItem('pm_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('pm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // -------------------------------------------------------------
  // 3. PROJECT ACTIONS (Create, Delete)
  // -------------------------------------------------------------
  const handleCreateProject = (name: string, description: string) => {
    const newProject: Project = {
      id: `p_${Date.now()}`, // generate simple unique ID based on timestamp
      name,
      description,
      createdAt: new Date().toISOString().split('T')[0], // yyyy-mm-dd
    };

    setProjects((prev) => [...prev, newProject]);
    // Automatically open the board of the newly created project
    setCurrentView(newProject.id);
  };

  const handleDeleteProject = (projectId: string) => {
    // Delete the project
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    // Delete all tasks associated with this project
    setTasks((prev) => prev.filter((t) => t.projectId !== projectId));
    // If the deleted project was the active view, return to dashboard
    if (currentView === projectId) {
      setCurrentView('dashboard');
    }
  };

  // -------------------------------------------------------------
  // 4. TASK ACTIONS (Create, Edit, Delete, Update Status)
  // -------------------------------------------------------------
  const handleOpenAddTask = () => {
    setTaskToEdit(null); // No task to edit means we are in "create" mode
    setIsTaskDialogOpen(true);
  };

  const handleOpenEditTask = (task: Task) => {
    setTaskToEdit(task); // Pass the task details to populate the dialog
    setIsTaskDialogOpen(true);
  };

  const handleSaveTask = (title: string, description: string, status: TaskStatus) => {
    if (taskToEdit) {
      // EDIT MODE: Update existing task details
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskToEdit.id ? { ...t, title, description, status } : t
        )
      );
    } else {
      // CREATE MODE: Add a new task to the current project board
      const newTask: Task = {
        id: `t_${Date.now()}`,
        projectId: currentView, // bind task to the open project
        title,
        description,
        status,
      };
      setTasks((prev) => [...prev, newTask]);
    }
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  // -------------------------------------------------------------
  // 5. RENDER LOGIC
  // -------------------------------------------------------------
  const activeProject = projects.find((p) => p.id === currentView);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header Navbar */}
      <Navbar totalProjects={projects.length} totalTasks={tasks.length} />

      {/* Main body layout (Sidebar + main workspace content) */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          currentView={currentView}
          projects={projects}
          onViewChange={setCurrentView}
          onOpenAddProject={() => setIsAddProjectOpen(true)}
        />

        {/* Core Workspace Viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {currentView === 'dashboard' ? (
            /* Dashboard: Overview and global statistics */
            <DashboardView
              projects={projects}
              tasks={tasks}
              onViewProject={setCurrentView}
              onOpenAddProject={() => setIsAddProjectOpen(true)}
              onDeleteProject={handleDeleteProject}
            />
          ) : activeProject ? (
            /* Kanban Board: Specific project board with columns */
            <ProjectBoardView
              project={activeProject}
              tasks={tasks}
              onBackToDashboard={() => setCurrentView('dashboard')}
              onOpenAddTask={handleOpenAddTask}
              onOpenEditTask={handleOpenEditTask}
              onDeleteTask={handleDeleteTask}
              onUpdateTaskStatus={handleUpdateTaskStatus}
            />
          ) : (
            /* Fallback view if active project no longer exists */
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <h3 className="text-lg font-bold text-gray-900">Project Not Found</h3>
              <p className="text-sm text-gray-500 mt-2">The selected project may have been deleted.</p>
              <button
                onClick={() => setCurrentView('dashboard')}
                className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>

      {/* -------------------------------------------------------------
          6. MODALS / FORMS (Conditional Render)
         ------------------------------------------------------------- */}
      {/* Create Project Modal */}
      <ProjectDialog
        isOpen={isAddProjectOpen}
        onClose={() => setIsAddProjectOpen(false)}
        onSave={handleCreateProject}
      />

      {/* Create / Edit Task Modal */}
      <TaskDialog
        isOpen={isTaskDialogOpen}
        taskToEdit={taskToEdit}
        onClose={() => setIsTaskDialogOpen(false)}
        onSave={handleSaveTask}
      />
    </div>
  );
}
