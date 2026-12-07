import data from '../../data/data.json' 
import * as SC from "../Filter/filter.styled"

export const Filter=()=>{
    return <SC.FilterList>
{data.map(({id, text})=>
<li key={id}>
    <button type="button">{text}</button>
    </li>
)}
    </SC.FilterList>
}