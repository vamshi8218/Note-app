import React from 'react'
import Section1 from './component/Section1/Section1'
import Section2 from './component/Section2/Section2'

const App = () => {
  const user=[
    {
      img:'https://images.unsplash.com/photo-1543269866-487350d6fa5e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
      intro:'',
      tag:'Satisfied',
      color:'royalblue'
    },
    {
      img:'https://images.unsplash.com/photo-1497681883844-82b4f0a359a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
      intro:'',
      tag:'Underserved',
      color:'orange'
    },
    {
      img:'https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=869',
      intro:'',
      tag:'UnderBanked',
      color:'deeppink'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1374',
      intro:'',
      tag:'Underserved',
      color:'lightseagreen'
    }
    
    
  ]
  return (
    <div>
      <Section1 user={user}/>
      <Section2/>
    </div>
  )
}

export default App
