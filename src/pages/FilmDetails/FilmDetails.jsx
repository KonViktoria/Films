import { useEffect, useState } from "react"
import { NavLink, useParams } from "react-router-dom"
import {byId} from '../../services/services'
import *as SC from './filmDetails.styled'
import filmDetails from '../../data/filmdetaliles.json'
import {Outlet} from "react-router-dom"



export const FilmDetails =()=>{
const [movies, setMovies]=useState(null)
const [isFavorite,setIsFavorite]=useState(false)
// 
const {id}=useParams()

const toggleFavorite=()=>{
const storeg=JSON.parse(localStorage.getItem('favorite')) ?? {results:[]}
const findFavorite=storeg.results.find((movie=>movie.id===movies.id))

if(findFavorite){
    const newFavorite=storeg.results.filter(movie=>movie.id!==movies.id)
    localStorage.setItem("favorite",JSON.stringify({
results:[...newFavorite]}))
setIsFavorite(false)
return
}
localStorage.setItem("favorite",JSON.stringify({
results:[...storeg.results, {id:movies.id,title:movies.title, poster_path:movies.poster_path,
vote_average: movies.vote_average,release_date: movies.release_date}]}))
setIsFavorite(true)
}

useEffect(()=>{
byId(id).then((response)=>{
setMovies(response.data)  
})

},[id])
useEffect(()=>{
const storeg=JSON.parse(localStorage.getItem('favorite')) ?? {results:[]}
const findFavorite=storeg.results.find((movie=>movie.id===Number(id)))
console.log(findFavorite)
if(!findFavorite){
    setIsFavorite(false)
}
else{
    setIsFavorite(true)
}

},[id])

    return <main><SC.Wrapper>         
 <SC.Img src= {`https://image.tmdb.org/t/p/original/${movies?.poster_path}`} alt={movies?.title}/>
   <div><h1>{movies?.title}</h1>
   <p>{movies?.overview}</p>
   <p>{movies?.release_date}</p>
   <p>{movies?.vote_average.toFixed(1)}</p>

 <SC.GanreList>
    {movies?.genres.map((genre)=>
    <SC.GanereListItem key={genre.id}>
        {genre.name}
    </SC.GanereListItem>)}
 </SC.GanreList>
 <button onClick={toggleFavorite} type='button'>{isFavorite? "Remove from Favorite": "Add to Favorite"}</button>
 </div>
    </SC.Wrapper>
 
    <SC.FilmNavList>
        {filmDetails.map(({id, text, href})=>
            <li key={id}>
                <NavLink to={href}>{text}
                </NavLink>
            </li>
        )}
    </SC.FilmNavList>

   <Outlet/>

    </main>
}
 // Деструктуризацией достаём id из объекта параметров.
//забирает динамическое значение с URL сторки 
 // useEffect выполняет побочный эффект — запрос на сервер.
 // [id] — массив зависимостей.
// useEffect выполняется после монтирования компонента
// и повторно, если изменится id фильма.
{/* Отображаем постер фильма.
movies?.poster_path — безопасно обращаемся к свойству,
пока данные ещё не загрузились. */}
  // Функция отправляет запрос к API и возвращает Promise.
  // После обновления состояния React перерисует компонент.