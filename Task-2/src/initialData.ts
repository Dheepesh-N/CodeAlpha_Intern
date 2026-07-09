import { Project, Task } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    description: 'Redesign the company landing page with modern responsive styles, cleaner typography, and dark mode.',
    createdAt: '2026-07-01',
  },
  {
    id: 'p2',
    name: 'Mobile App Launch',
    description: 'Prepare promotional material, app store screenshots, and user guides for the upcoming mobile application launch.',
    createdAt: '2026-07-05',
  },
];

export const INITIAL_TASKS: Task[] = [
  // Website Redesign tasks
  {
    id: 't1',
    projectId: 'p1',
    title: 'Research modern color schemes',
    description: 'Look into popular minimalist palettes, high-contrast off-whites, and midnight slate colors.',
    status: 'TODO',
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Create wireframes',
    description: 'Design preliminary wireframes for the homepage, pricing section, and contact page.',
    status: 'IN_PROGRESS',
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Setup Vite project skeleton',
    description: 'Initialize a clean React + TypeScript build using Vite and configure Tailwind CSS.',
    status: 'DONE',
  },

  // Mobile App Launch tasks
  {
    id: 't4',
    projectId: 'p2',
    title: 'Draft press release',
    description: 'Write an engaging press release highlighting the key capabilities and core features of our mobile app.',
    status: 'TODO',
  },
  {
    id: 't5',
    projectId: 'p2',
    title: 'Design app store screenshots',
    description: 'Create high-resolution promotional screenshots emphasizing the clean and minimal user interface.',
    status: 'IN_PROGRESS',
  },
];
