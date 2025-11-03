import React from 'react';
import { BsCheck2Square } from 'react-icons/bs';
import { FiPlus } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white py-4 px-8 flex justify-between items-center border-b">
      <div className="flex items-center">
        <BsCheck2Square className="h-6 w-6 mr-3 text-black" />
        <h1 className="text-2xl font-bold tracking-tight">TaskMaster</h1>
        <nav className="ml-12">
          <a href="#" className="text-gray-600 hover:text-gray-900 mr-6 text-lg">Home</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 mr-6 text-lg">Projects</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-lg">Labels</a>
        </nav>
      </div>
      <div className="flex items-center">
        <button className="bg-gray-100 hover:bg-gray-200 rounded-full p-2.5 mr-6">
          <FiPlus className="h-5 w-5 text-gray-700" />
        </button>
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          alt="User avatar"
          className="h-10 w-10 rounded-full"
        />
      </div>
    </header>
  );
};

export default Header;
