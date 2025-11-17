import React from 'react'
import RightcardContent from './RightcardContent'

const Rightcard = (props) => {
  return (
    <div className='h-full shrink-0 w-60 rounded-4xl overflow-hidden relative'>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <RightcardContent id={props.id} tag={props.tag} color={props.color}/>
    </div>
  )
}

export default Rightcard