import React from 'react';
import { FiTrash2 } from 'react-icons/fi';

const TaskItem = ({ task, isLast }) => {
  const borderClass = isLast ? '' : 'border-b';
  return (
    <div className={`flex items-center justify-between py-5 px-4 ${borderClass}`}>
      <div className="flex items-center">
        <input type="checkbox" className="h-6 w-6 mr-5 border-gray-300 rounded" />
        <div>
          <p className="font-medium text-lg">{task.title}</p>
          <p className="text-md text-gray-500">{task.category}</p>
        </div>
      </div>
      <button className="text-gray-400 hover:text-red-500">
        <FiTrash2 className="h-6 w-6" />
      </button>
    </div>
  );
};

export default TaskItem;
