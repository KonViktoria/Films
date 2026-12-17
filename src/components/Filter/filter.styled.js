import styled from "styled-components";

export const FilterList=styled.ul`
display: flex;
justify-content: end;
gap: 20px;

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
color: ${p=>{
    if(p.filter==="movie"&&p.text==="Movies"){
return p=>p.theme.colors.activeText
}

if(p.filter==="tv"&&p.text==="Series"){
    return p=>p.theme.colors.activeText
}
}};
padding: 6px;
border-radius: 20px;
width: 100px;


`