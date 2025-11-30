
import './App.css';
import { useState } from 'react';
import { TodoForm } from './components/TodoForm';
import {TodoList} from './components/TodoList'

// Головний компонент, що містить весь стан
// Управляє списком завдань
// Передає функції та дані як props дочірнім компонентам

function App() {

  const [tasksList, setTasksList] = useState([
    {
      id: 2215,
      text: 'creat to-do list',
      priority: 'high',
      done: false

    }
  ]);


 
  

  return (
    <div className='container'>
      <header><h1>To-Do List</h1></header>
     <main className='wrapper'>
        <TodoForm tasksList={tasksList} setTasksList={setTasksList} />
        <TodoList tasksList={tasksList} setTasksList={ setTasksList} />
      </main>
      <footer>© {`${new Date().getFullYear()}`} Hillel IT School</footer>
    </div>
  )
}

export default App
