import React from 'react'

export  function SelectPriority({priority, setPriority}) {
  return (
      <>
          <select className="form-select-sm" id="inputGroupSelect01"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
        </select>
      </>
  )
}

