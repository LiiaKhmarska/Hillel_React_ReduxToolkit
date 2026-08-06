import React from 'react'

const buttonsList = [
    { id:'all', text: 'All' },
    { id:'high', text: 'High' },
    { id:'medium', text: 'Medium' },
    { id:'low',text:'Low'}
]


export  function TodoFilters({currentFilter, handleFilter}) {
  return (
      <>
            <div className="group-btn-filter" >
                {
                    buttonsList.map(item => {
                        const isActive = currentFilter === item.id ? 'active' : '';
                                        
                        return (
                            <button type="button"
                                onClick={() => handleFilter(item.id)}
                                key={item.id} className={`btn btn-outline-primary ${isActive}`} >
                                {item.text}
                            </button>)
                    })
                }
        </div> 
      </>
  )
}
