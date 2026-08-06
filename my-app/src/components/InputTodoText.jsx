import React from 'react'

export function InputTodoText({value, setValue}) {
  return (
      <>
          <input type="text"
              className="form-control"
              placeholder="Type your task here"
              aria-label="Task text"
              aria-describedby="button-addon2"
              value={value}
              onChange={(e) => setValue(e.target.value)}
          />
      </>
  )
}
