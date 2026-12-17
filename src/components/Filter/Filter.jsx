import data from '../../data/data.json' 
import * as SC from "../Filter/filter.styled"
import { useSearchParams } from 'react-router-dom'
import {filterData} from "../../data/data"
export const Filter=()=>{
const [searchParams, setSearchParams]=useSearchParams()
const page=Number(searchParams.get("pageNumber")?? 1)
const movieName=searchParams.get("movieName")??""
const filter=searchParams.get("filter")??"movie"

const handleFilterChange=(event)=>{
    const {innerText}=event.currentTarget

    
    setSearchParams({
        filter: innerText==="Movies"?"movie":"tv",
        pageNumber:page,
        movieName
    })
}

    return <SC.FilterList>
{filterData.map(({id, text,Icon})=>
<li key={id}>
    <SC.FilterButton onClick={handleFilterChange} type="button"
    filter={filter} text={text}
    >{<Icon fill={filter==="tv"?'black':'gold'}/>}
        {text}

    </SC.FilterButton>
    </li>
)}
    </SC.FilterList>
}