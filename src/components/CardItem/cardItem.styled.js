import styled from "styled-components";


export const MovieListItem=styled.li`
width: ${p=>p.theme.space[9]}px;
height: ${p=>p.theme.space[11]}px;
position: relative;
`
export const MovieTitle=styled.h2`
color:${p=>p.theme.colors.primary}
`
export const Movierating=styled.p`

color:${p=>{
    if(p.rating<5){
        return "red"
    }
    if(p.rating>=5||p.rating<8){
        return "gold"
    }
    if(p.rating>=8){
        return "green"
    }
}};
background-color: wheat;
position: absolute;
bottom: 155px ;
left: 20px;
`
 export const MovieDate=styled.p`
 position: absolute;
 left: 45%;
 bottom: 155px;
 `
 export const MovieFavorite=styled.div`
background-color: rgba(0, 0, 0, 0.3);
position: absolute;
right:10px;
top:10px;
width: 24px;
height: 24px;
padding: 4px 3px 0 3px;
border-radius: 50%;
 `