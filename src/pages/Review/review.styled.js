import styled from 'styled-components'

export const ReviewsList=styled.ul`

`
export const ReviewsListItem = styled.li`
    &:not(:last-child) {
        border-bottom: 1px solid gray;
    }
`;