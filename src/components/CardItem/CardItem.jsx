import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { MdOutlineFavorite } from "react-icons/md";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import films from '../../assets/films.png'
import * as SC from '../CardItem/cardItem.styled'
import { checkFavorite } from '../../utils/checkFavotite';
export const CardItem=({id,title,poster_path,vote_average,release_date})=>{
 const [isFavorite,setIsFavorite]=useState(false)

useEffect(()=>{

checkFavorite(id, setIsFavorite)
},[id])

    return <SC.MovieListItem >
                <NavLink to={`/movie/${id}`}>
                <img width='400px' height='600px' src={poster_path ? `https://image.tmdb.org/t/p/w400/${poster_path}`: films} alt={title}/>
                <SC.MovieTitle>{title}</SC.MovieTitle>
        
                <SC.Movierating rating={vote_average}> <FaRegStarHalfStroke /> {vote_average.toFixed(1)}</SC.Movierating>
                <SC.MovieDate>{release_date.slice(0, 4)}</SC.MovieDate> 
                <SC.MovieFavorite>
               <MdOutlineFavorite fill={isFavorite? "gold": "white"}/>
               </SC.MovieFavorite>
                </NavLink>
            </SC.MovieListItem>
}