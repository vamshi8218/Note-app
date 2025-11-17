import React from 'react'

const RightcardContent = (props) => {
    console.log(props.color)
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full flex flex-col justify-between p-3'>
                <h2 className='rounded-full h-8 w-8 text-1xl font-semibold flex flex-col justify-center items-center bg-white'>{props.id+1}</h2>
                <p className='text-white text-lg  leading-6 mt-30 '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quae vel, dolor doloribus hic unde aspernatur?</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}}  className='px-3 py-1 rounded-full active:bg-emerald-50 text-white  font-medium'>{props.tag}</button>
                    <button style={{backgroundColor:props.color}} className='px-4 py-1 rounded-full active:bg-blue-300 text-white  font-medium'><i className="ri-arrow-right-long-fill"></i></button>
                </div>

        </div>
    </div>
  )
}

export default RightcardContent
