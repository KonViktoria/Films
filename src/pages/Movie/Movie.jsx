import { useState, useRef,useEffect} from "react"
import { useSearchParams } from "react-router-dom"
import { getByName } from "../../services/services"
import {Card} from '../../components/Card/Card'
import {Form} from '../../components/Form/Form'
import PaginatedItems from "../../components/Pagination/Pagination"

export const Movie = () =>{
const [movies, setMovies]=useState(null)
const [searchParams, setSearchParams]=useSearchParams()
const ref= useRef()
const page=Number(searchParams.get("pageNumber")?? 1)
const movieName=searchParams.get("movieName")??""
const [name, setName]=useState(movieName)
const filter =searchParams.get("filter")??"movie"



useEffect(()=>{
if(movieName!==""){
getByName(movieName,page,filter).then((response)=>{
setMovies(response.data)
})
}
},[movieName, page, filter])

const handelSubmit=(event)=>{
    event.preventDefault()
setSearchParams({
    pageNumber:1,
    movieName:name
})

}

const handelInput=(event)=>{
const {value}=event.target

setName(value)
}
// Очищаем поле поиска
 const clearInut=()=>{
    setName('')
// Возвращаем фокус в input
    ref.current.focus()
    setSearchParams({})
 }
    return<main>
{/* Передаём обработчики и состояния в Form */}
        <Form handelSubmit={handelSubmit}
        name={name}
        handelInput={handelInput}
        clearInut={clearInut}
        ref={ref}
        />
    <Card movies={movies} />
    
{movies?.total_pages>1 &&<PaginatedItems
setPageNumber={setSearchParams}
totalPages={movies?.total_pages}
currentPage={page-1} 
movieName={movieName}
/>}

    </main>
}
// Ссылка на DOM-элемент input
// Обработчик отправки формы
// Запрашиваем фильмы по названию
// Сохраняем весь объект data,потому что Card использует movies.results
// Получаем значение из input
// Деструктуризация event.target
// Обновляем состояние name