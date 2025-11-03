import React from 'react';
import Header from './components/Header';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <TaskList />
      </main>
    </div>
  );
}

export default App;
