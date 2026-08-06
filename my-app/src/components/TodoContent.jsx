import React from 'react'

export function TodoContent({isEdit, editTask, setEditTask, task, toggleTask}) {
  return (
      <>
        {isEdit ? (
                          <div className="input-group edit-group">
                              <input type="text" className="form-control"
                                  id="edit-input" value={editTask}
                                  onChange={(e) => setEditTask(e.target.value)} />
                          </div>
                      ) : (
                          <>
                              <input className="form-check-input" type="checkbox" checked={task.done} onChange={()=>toggleTask(task.id)}/>
                              <div className={`${task.done ? 'task-done task-text':'task-text'}`}>{task.text}</div>
                          </>
                      )}
      </>
  )
}
