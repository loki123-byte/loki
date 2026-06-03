import React, { useState } from 'react'

const P = () => {
  const [a, setA] = useState(false)

  return (
    <div>
      <h1>{a ? "going" : "coming"}</h1>
      <button onClick={() => setA(!a)}>
        Change
      </button>
    
    </div>
    
  ) 
}

export default P