// Приймає функцію для додавання завдання через props
// Контролює стан input поля
// Обробляє submit форми

import { useState } from "react";

export function TodoForm({ setTasksList, tasksList }) {
    
    const [value, setValue] = useState('');
    const [priority, setPriority] = useState('medium');

    function handleAddTask() {
        if (!value) return;
        
        const newTask = {
            id: Date.now(),
            text: value,
            priority: priority,
            done: false
        }
        setTasksList([...tasksList, newTask]);
        setValue('');
        setPriority('medium')
    }

    return (
        <>
    <div className="input-cap"><h5>Your task</h5><h5 className="h-priority">Priority</h5></div>    
    <div className="input-group" style={{ marginBottom: '10px' }}>
    <input type="text" className="form-control" placeholder="Type your task here" aria-label="Task text" aria-describedby="button-addon2" value={ value} onChange={(e) => setValue(e.target.value)}/>
    <select className="form-select-sm" id="inputGroupSelect01"  value={priority}
                    onChange={(e) => setPriority(e.target.value)}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
  </select>
  <button className="btn btn-success" type="button" id="button-addon2" onClick={handleAddTask}>Add task</button>
</div>
        </>
    )
}