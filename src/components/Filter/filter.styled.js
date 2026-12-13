import styled from "styled-components";

export const FilterList=styled.ul`
display: flex;
justify-content: end;

`
export const FilterButton=styled.button`
background-color: ${p=>{
    if(p.filter==="movie"&&p.text==="Movies"){
return p=>p.theme.colors.gold
}
if(p.filter==="tv"&&p.text==="Series"){
    return p=>p.theme.colors.gold
}
}};

`