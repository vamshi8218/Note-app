import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
    
  return (
    <div id='right' className='h-full  flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 w-2/3 '>
        {props.user.map(function(e,idx){
            return <Rightcard key={idx} color={e.color} id={idx} img={e.img} tag={e.tag}/>
        })}
        
    </div>
  )
}

export default RightContent