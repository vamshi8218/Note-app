import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])


  const submittedhandler =(e)=>{
    e.preventDefault()
    
    const copyTask = [...task];

    copyTask.push({title,detail})

    setTask(copyTask)
  

    setTitle('')
    setDetail('')
  }

  const deletenote=(idx)=>{
    const copyTask =[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
       <form onSubmit={(e)=>{
        submittedhandler(e)
       }} 
       className=' flex  items-start lg:w-1/2 flex-col gap-4  p-10 '>
          <h1 className='text-3xl font-bold'>Add Notes</h1>
          {/* INPUT */}
          <input type="text" placeholder='Enter Note Heading'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
          className='px-5 py-2  font-medium w-full border-2 rounded' />


          {/* DETAILS */}
          <textarea type="text" placeholder='Details'
          className='px-5 py-2 w-full h-32 font-medium border-2 rounded'
          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }} />

        <button className='bg-white text-black active:scale-95 w-full font-medium px-5 py-2  rounded'>Add Note</button>
       </form>

      <div className=' lg:w-1/2 lg:border-l-2 p-10 '>
          <h1 className='text-3xl font-bold'>Your Notes</h1>
          <div className='flex flex-wrap gap-4 mt-6 h-[90%] overflow-auto'>
              {task.map(function(e,idx){
                return <div key={idx}  className='h-55 bg-cover flex justify-between flex-col items-start w-40 rounded-xl  text-black p-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] '>

                  <h3 className='leading-tight text-lg font-medium font-bold'>{e.title}</h3>
                  <p className='mt-2 leding-tight text-xs font-semibold text-gray-600'>{e.detail}</p>

                  <button onClick={()=>{
                    deletenote(idx)
                  }} className='w-full py-1 text-xs cursor-pointer active:scale-95
                  rounded font-bold text-white bg-red-500'>Delete</button>
                </div>
              })}
          </div>
      </div>  
    </div>
  )
}

export default App
