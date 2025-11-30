// Відображає окреме завдання
// Приймає дані завдання та функції через props
// Обробляє клік по checkbox та кнопці видалення

export function TodoItem({ task, toggleTask, removeTask, handleStartEdit, isEdit, editTask, setEditTask, handleSave, setEditId }) {
    
    function handleCancel () {
        setEditId(null);
        setEditTask('');        
    }

    return (
        <>
            <li className="item-container" >
                {isEdit ? (
                    <div className="input-group edit-group">
                        <input type="text" cassName="form-control"
                            id="edit-input" value={editTask}
                            onChange={(e) => setEditTask(e.target.value)} />
                    </div>
                ) : (
                    <>
                        <input className="form-check-input" type="checkbox" checked={task.done} onChange={()=>toggleTask(task.id)}/>
                        <div className={`${task.done ? 'task-done task-text':'task-text'}`}>{task.text}</div>
                    </>
                )}
                
                <span className={`badge text-bg-${task.priority}`}>{task.priority}</span>
                {
                    isEdit ? (
                        <>
                        <button title="save" onClick={()=> handleSave(task.id)}>💾</button>
                        <button title="cancel" onClick={handleCancel}>❌</button>
                        </>
                    ) : (
                        <>
                        <button onClick={()=>handleStartEdit(task)} title="edit">🖊</button>
                        <button onClick={()=>removeTask(task.id)} title="delete">🗑️</button>
                        </>   
                    )
                }
            </li>
        
        </>
    )
}