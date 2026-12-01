import { useEffect, useState } from "react"
import {getReview} from "../../services/services"
import { useParams } from "react-router-dom"
import*as SC from './review.styled'
 import { FaFilePen } from "react-icons/fa6";
import { CiCalendarDate } from "react-icons/ci";


export const Review =()=>{
const [reviews, setReviews]=useState([])
const {id}=useParams()
console.log(reviews);

useEffect(()=>{
    getReview(id).then(response=>{
        setReviews(response.data.results)
    })
},[id])

    return<SC.ReviewsList>
{reviews.map(({id,author, content, created_at})=>
<SC.ReviewsListItem key={id}>
    <h3><FaFilePen/> {author}</h3>
    <p>{content}</p>
<p><CiCalendarDate/>   {created_at.slice(0, 10).split("-").reverse().join("-")}</p>

</SC.ReviewsListItem>)}

    </SC.ReviewsList>

   
}