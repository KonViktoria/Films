import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { getPopular } from "../../services/services"
import * as SC from './home.styled'
import {Card} from '../../components/Card/Card'
import PaginatedItems from "../../components/Pagination/Pagination"
import ReactPaginate from 'react-paginate';


export const Home=()=>{
const [topMovies, setTopMovies]=useState(null)
// const [page,setPage]=useState(1)
const [searchParams, setSearchParams]=useSearchParams()
const page= Number(searchParams.get("pageNumber")??1)


useEffect(()=>{
  
getPopular(page).then((response)=>{
setTopMovies(response.data);
})
},[page])

useEffect(()=>{
  setSearchParams({
        pageNumber: page
    })
},[])

return <main>

<Card movies={topMovies} />

<PaginatedItems 
setPageNumber={setSearchParams}
totalPages={Number(topMovies?.total_pages)}
currentPage={page-1} />
</main>
}
// Загружаем популярные фильмы после монтирования компонента
 // Отправляем запрос и получаем Promise
 // Сохраняем данные сервера в состояние
 {/* Передаём полученные фильмы в компонент Card */}