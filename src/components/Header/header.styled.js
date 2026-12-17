import styled from 'styled-components'

export const Header=styled.header`
display: flex;
justify-content: space-around;
align-items: center;
background-color: ${p => p.theme.colors.headerBcg};
    border-bottom: ${p => p.theme.borders.normal};
height: 80px;
margin-bottom: 50px;
    box-shadow: ${p => p.theme.shadows.boxShadow};

`
