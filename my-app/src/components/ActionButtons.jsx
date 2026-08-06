import React from 'react'

export function ActionButtons({ isEdit, onSave, onCancel, onEdit, onDelete }) {
 
  return (
      <>
          {
            isEdit ? (
                <>
                    <button title="save" onClick={onSave}>💾</button>
                    <button title="cancel" onClick={onCancel}>❌</button>
                 </>
                ) : (
                <>
                    <button onClick={onEdit} title="edit">🖊</button>
                    <button onClick={onDelete} title="delete">🗑️</button>
                    </>   
                )
            } 
      </>
  )
}
