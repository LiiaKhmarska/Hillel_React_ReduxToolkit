// Приймає функцію для додавання завдання через props
// Контролює стан input поля
// Обробляє submit форми

import { useState } from "react";
import { InputTodoText } from "./InputTodoText";
import { SelectPriority } from "./SelectPriority";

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
        <InputTodoText value={value} setValue={setValue} />
        <SelectPriority priority={priority} setPriority={ setPriority} />
        <button className="btn btn-success" type="button" id="button-addon2" onClick={handleAddTask}>Add task</button>
    </div>
        </>
    )
}