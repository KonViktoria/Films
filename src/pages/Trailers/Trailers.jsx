import {getTrailers} from '../../services/services'
import { useParams } from 'react-router-dom'
import { VideoPlyer } from '../../components/VideoPlayer/VideoPlayr'
import { useEffect, useState } from 'react'

export const Trailers =()=>{
const [videos, setVideos]=useState([])
const {id}=useParams()
console.log(videos);

useEffect(()=>{
    getTrailers(id).then(response=>{
        setVideos(response.data.results)
    })
}, [id])


    return <>
    <VideoPlyer videos={videos}/>
    </>
}