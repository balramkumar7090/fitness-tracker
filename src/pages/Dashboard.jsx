import React from 'react'
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {

    const navigate =useNavigate();

    const bodyType =[
        {name:"Lean",image:"https://i.pinimg.com/736x/61/c9/62/61c962c4f828d040392a6706b2dfcd8f.jpg",desc:"Lean body type, for toned body"},
         {name:"Bulky",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"For muscle mass gain"},
          {name:"fit",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"For healthy fit body"},
           {name:"Athletic",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"For ultra endurance"},
           {name:"Shreded",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"For body thern"},
            {name:"Power",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"for power thern body"},
             {name:"FatLoss",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhUPfT9Gd4FfiwG2Ey3hkXgXEz1dC1fw65g&s",desc:"for musicle fit"}
    ];

    const handleSelect=(name)=>{
         navigate(`/target-setup?bodyType=${name}`)
    }
  return (
    <div className='bg-gray-200 min-h-screen p-4'>
        <h1 className='text-3xl text-center font-bold text-yellow-500'>Choose your BodyType</h1>

        <div className='grid md:grid-cols-3 gap-4 max-w-6xl mx-auto'>
         {bodyType.map((item)=>(
            <div key={item.name} onClick={()=>handleSelect(item.name)} className='bg-white p-6 rounnded-xl text-center shadow-xl hover:scale-105 transition-all cursor-pointer'>
              <img src={item.image} alt={item.name} className="h-40 w-40 rounded-full object-cover mx-auto mb-4"/>
              <h2 className='text-gray-700 font-semibold text-xl'>{item.name}</h2>
              <p className='text-md mb-4 text-gray-600'>{item.desc}</p>

              <button  className='bg-indigo-600 px-4 py-2 rounded-xl hover:bg-indigo-700 text-white'>Select</button> 
            </div>
         ))

         }
        </div>

    </div>
  )
}

export default Dashboard