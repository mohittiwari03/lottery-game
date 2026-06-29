import React from 'react'

function ChooseTickes({n, handleSelect}) {
  return (
    <button 
    onClick={() => handleSelect(n)}
    className='border text-3xl rounded-md px-2 border-pink-300'>
        {n}
    </button>
  )
}

export default ChooseTickes;
