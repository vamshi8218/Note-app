import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'

const Page1 = (props) => {
  return (
    <div className='pb-15 pt-6 h-[85vh] w-full bg-red-50 flex items-center gap-10'>
        <Leftcontent/>
        <RightContent user={props.user}/>
    </div>
  )
}

export default Page1