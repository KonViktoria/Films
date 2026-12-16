import { useEffect, useState } from "react"
import {useSearchParams} from "react-router-dom"
import {Card} from '../../components/Card/Card'
import PaginatedItems from '../../components/Pagination/Pagination'


export const Favorite= ()=>{
const [favorite, setFavorite]=useState(null)
const [searchParams, setSearchParams]=useSearchParams()
const filter=searchParams.get("filter")??"movie"
const page= Number(searchParams.get("pageNumber")??1)

const favoriteToRender = {
    results: favorite?.results.slice((page - 1) * 20, page * 20) ?? []
}


useEffect(()=>{
  const storeg=JSON.parse(localStorage.getItem(filter))
  setFavorite(storeg)
 
},[filter])
    return <main>
<Card movies={favoriteToRender}/>
{favorite?.totalPages&&<PaginatedItems
setPageNumber={setSearchParams}
totalPages={Math.ceil(favorite?.results.length/20)}
currentPage={page-1} 
/>}
    </main>
}


//    const data= localStorage.getItem("favorite") 
//   const result=JSON.parse(data) 

