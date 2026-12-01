import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import {getCast} from "../../services/services"
import ph from '../../assets/ph.png'
import *as SC from './cast.styled'

export const Cast=()=>{
    const [cast, setCast]=useState([])
const {id}=useParams()

    console.log(cast);
    useEffect(()=>{
     getCast(id).then(response=>{
setCast(response.data.cast)
     }) 
    },[id])
    return<>
    <SC.CastList className="">
        {cast.map(({id,name,character,profile_path})=><li key={id}>
            <img width="400px" height="600px" src={profile_path ? `https://image.tmdb.org/t/p/w400/${profile_path}`: ph} alt={name}/>
            <h4>{name}</h4>
            <p>{character}</p>
        </li>)}
    </SC.CastList>
    </>
}