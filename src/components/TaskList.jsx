import React from 'react';
import TaskItem from './TaskItem';

const tasks = [
  {
    id: 1,
    title: 'Buy groceries for the week',
    category: 'Grocery Shopping',
  },
  {
    id: 2,
    title: 'Plan the next project phase',
    category: 'Project Planning',
  },
  {
    id: 3,
    title: 'Go for a run in the park',
    category: 'Fitness',
  },
  {
    id: 4,
    title: "Read a chapter of 'The Great Gatsby'",
    category: 'Reading',
  },
];

const TaskList = () => {
  return (
    <div className="px-32 py-12">
      <h2 className="text-4xl font-bold mb-8">My Tasks</h2>
      <div className="bg-white shadow-sm rounded-lg">
        {tasks.map((task, index) => (
          <TaskItem key={task.id} task={task} isLast={index === tasks.length - 1} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
