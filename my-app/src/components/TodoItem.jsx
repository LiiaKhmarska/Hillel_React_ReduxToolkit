// Відображає окреме завдання
// Приймає дані завдання та функції через props
// Обробляє клік по checkbox та кнопці видалення
import { ActionButtons } from "./ActionButtons";
import { TodoContent } from "./TodoContent";

export function TodoItem({ task, toggleTask, removeTask, handleStartEdit, isEdit, editTask, setEditTask, handleSave, setEditId }) {
    
    function handleCancel () {
        setEditId(null);
        setEditTask('');        
    }

    return (
        <>
            <li className="item-container" >
                <TodoContent
                    isEdit={isEdit}
                    editTask={editTask}
                    setEditTask={setEditTask}
                    toggleTask={toggleTask}
                    task={task}
                />
                <span className={`badge text-bg-${task.priority}`}>{task.priority}</span>
                <ActionButtons
                    isEdit={isEdit}
                    onSave={() => handleSave(task.id)}
                    onCancel={handleCancel}
                    onEdit={() => handleStartEdit(task)}
                    onDelete={() => removeTask(task.id)}
                />

            </li>
        
        </>
    )
}