import { useState, useEffect } from 'react';
import { NavLink, useSearchParams } from 'react-router-dom';
import { MdOutlineFavorite } from "react-icons/md";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import films from '../../assets/films.png'
import * as SC from '../CardItem/cardItem.styled'
import { checkFavorite } from '../../utils/checkFavotite';

export const CardItem=({id,title,poster_path,vote_average,release_date})=>{
 const [isFavorite,setIsFavorite]=useState(false)
 const [searchParams, setSearchParams]=useSearchParams()
 const filter=searchParams.get("filter")??"movie"

const toggleFavorite=()=>{
const storeg=JSON.parse(localStorage.getItem(filter)) ?? {results:[]}
const findFavorite=storeg.results.find((movie=>movie.id===id))

if(findFavorite){
    const newFavorite=storeg.results.filter(movie=>movie.id!==id)
    localStorage.setItem(filter,JSON.stringify({
results:[...newFavorite]}))
setIsFavorite(false)
return
}
localStorage.setItem(filter,JSON.stringify({
results:[...storeg.results, {id,title,poster_path,
vote_average,release_date}]}))
setIsFavorite(true)
}

useEffect(()=>{

checkFavorite(id,setIsFavorite,filter)
},[id])

    return <SC.MovieListItem >
                <NavLink to={`/movie/${id}?filter=${filter}`}>
                <img width='400px' height='600px' src={poster_path ? `https://image.tmdb.org/t/p/w400/${poster_path}`: films} alt={title}/>
                <SC.MovieTitle>{title}</SC.MovieTitle>
        
                <SC.Movierating rating={vote_average}> <FaRegStarHalfStroke /> {vote_average.toFixed(1)}</SC.Movierating>
                <SC.MovieDate>{release_date?.slice(0, 4)}</SC.MovieDate> 
                <SC.MovieFavorite>
               <MdOutlineFavorite onClick={toggleFavorite} fill={isFavorite? "gold": "white"}/>
               </SC.MovieFavorite>
                </NavLink>
            </SC.MovieListItem>
}