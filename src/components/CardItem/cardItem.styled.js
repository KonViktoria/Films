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
 color: ${p => p.theme.colors.secondary};
 `
 export const MovieFavorite=styled.div`
position: absolute;
    right: 12px;
    top: 12px;
    z-index: 2;

    width: 36px;
    height: 36px;

    display: flex;
    align-items: center;
    justify-content: center;

    background-color: rgba(18, 17, 16, 0.6);
    border-radius: 50%;

    font-size: 22px;
    cursor: pointer;
    transition: ${p => p.theme.transitions.normal};

    &:hover {
        background-color: rgba(18, 17, 16, 0.9);
        box-shadow: ${p => p.theme.shadows.goldGlow};
    }
`