import React, { useEffect, useState } from 'react'
import Recipes from '../components/Recipes';
import Nav from '../components/Nav';


const Foods = () => {
 const [recipes,setRecipes]=useState([])

   useEffect(()=>
   {
    fetch('https://dummyjson.com/recipes')
    .then(res => res.json())
    .then((data)=>setRecipes(data.recipes));
   }
    ,[])
  console.log(recipes)
 
  return (
    <>
    
     <div className='container flex flex-wrap justify-between'>
      {
        recipes.map((item)=>{

          return(
             <Recipes 
              imgSrc={item.image}
              title={item.name}
              indGre={item.cuisine}
              tag={item.tags}
             />
          )
        })
      }
     </div>
    </>
  )
}

export default Foods
