import React from 'react'
import { useState } from 'react'

const App = () => {
  const [a, setA] = useState('')
  const submitted=(e)=>{
    e.preventDefault()
    console.log('form submitted',a)

    setA('');
    
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitted(e)
      }}>
        <input type="text" placeholder='name' 
        value={a}
        onChange={(e)=>{
          setA(e.target.value);
        }}/>
        <button>Submit</button>
      </form>

    </div>
  )
}

export default App