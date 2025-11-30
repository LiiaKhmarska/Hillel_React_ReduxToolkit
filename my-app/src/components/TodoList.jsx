// Приймає масив завдань та функції через props
// Рендерить список TodoItem компонентів
// Використовує map() для створення списку

import { useState } from 'react'
import { TodoItem } from './TodoItem'

const buttonsList = [
    { id:'all', text: 'All' },
    { id:'high', text: 'High' },
    { id:'medium', text: 'Medium' },
    { id:'low',text:'Low'}
]


export function TodoList({ tasksList, setTasksList }) {
    const [currentFilter, setCurrentFilter] = useState('all');
    const [editId, setEditId] = useState(null);
    const [editTask, setEditTask] = useState("");


    function handleFilter(filter) {
            setCurrentFilter(filter)
        }

       function toggleTask(id) {
        setTasksList([...tasksList.map(task => task.id===id ?{...task, done:!task.done}:{...task})])
    }

      function removeTask(id) {
          setTasksList([...tasksList.filter((task) => task.id !== id)]);
    }

    function handleStartEdit(task) {        
        setEditId(task.id);
        setEditTask(task.text)

    }

    
    function handleSave(id) {
        const updatedTasks = tasksList.map(item => item.id === id ? { ...item, text: editTask } : item);
        setTasksList(updatedTasks);
        setEditTask('');
        setEditId(null)

    }

    const filtredTasks = currentFilter==='all'? tasksList: tasksList.filter(task => task.priority===currentFilter)
    
    return (
        <>
            <div className="group-btn-filter" >
                {
                    buttonsList.map(item => {
                        const isActive = currentFilter === item.id ? 'active' : '';
                                        
                       return (<button type="button" onClick={()=>handleFilter(item.id)} key={item.id} className={`btn btn-outline-primary ${isActive}`} >{item.text}</button>)
                    })
                }
        </div>    
        <div className="card">
                <ul className="list-group list-group-flush">
                    {filtredTasks.length ===0 ?(
                        <h3>You don`t have any task</h3>
                    ) : (
                            filtredTasks.map(task => {
                                const isEdit =task.id === editId
                                return (
                                <TodoItem key={task.id} task={task}
                                    toggleTask={toggleTask}
                                    removeTask={removeTask}
                                    handleStartEdit={handleStartEdit}
                                    isEdit={isEdit}
                                    editTask={editTask}
                                    setEditId={setEditId}
                                    setEditTask={setEditTask}
                                    handleSave={handleSave}
                                    />
            )})
                    )}
            
        </ul>
            </div>
    </>
    )
}