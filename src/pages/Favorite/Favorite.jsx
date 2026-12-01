import { useEffect, useState } from "react"
import {Card} from '../../components/Card/Card'
export const Favorite= ()=>{
const [favorite, setFavorite]=useState(null)
const [page,setPage]=useState(1)

useEffect(()=>{
  const storeg=JSON.parse(localStorage.getItem("favorite"))
  setFavorite(storeg)
},[])
    return <main>
<Card movies={favorite}/>
    </main>

}
//    const data= localStorage.getItem("favorite") 
//   const result=JSON.parse(data) 

