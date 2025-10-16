import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header/Header';
import Board from './Components/Board/Board';
import TaskPage from './Components/Board/TaskPage/TaskPage';
import Footer from './Components/Footer/Footer';
import { dataMock } from './dataMock';
import { useState, useEffect } from 'react';

function App() {
  const [ columns, setColumns] = useState(() => {
    const saved = localStorage.getItem('kanbanData');
    return saved ? JSON.parse(saved) : dataMock;
  });

  useEffect(() => {
    localStorage.setItem('kanbanData', JSON.stringify(columns));
  }, [columns]);

  return (
    <Router>
      <div>
      <Header />
      <main className='main'>
      <Routes>
        <Route path='/' element={
          <div className='boardWrapper'>
        <Board columns={columns} setColumns={setColumns} />
        </div>} />
        <Route path='/tasks/:taskId' element={<TaskPage />} />
      </Routes>
      </main>
      <Footer columns ={columns} />
      </div>
    </Router>
  );
}

export default App;