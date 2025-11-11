import { Link } from 'lucide-react'
import React from 'react'


const About = () => {
  return (
    <div>
      <div>
       <div className='w-full h-40 bg-amber-600 text-8xl  flex-col items-center justify-center'>
        <div className='text-center'>About us</div>
       </div>
       <div>
       <div>
         <img src="about.png" alt="About" className="w-full h-full" />

       </div>
       <div className='bg-amber-900 '>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor minus voluptatibus cupiditate explicabo ipsam eos, quisquam temporibus. Aliquam dolores illo in dicta deserunt quas, quidem iusto, possimus laudantium iure officiis?</p>
       </div>
       </div>
      </div>
    </div>
  )
}

export default About