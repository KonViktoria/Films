import { Navigation } from "../Navigation/Navigation"
import *as SC from './header.styled'
import {Filter} from "../Filter/Filter"
export const Header=()=>{
    return <SC.Header>
              <Navigation/>
              <Filter/>
           </SC.Header>
}

 {/* Внутри HTML-тега header вызываем компонент Navigation.
            Именно он создаст ссылки для перехода между страницами. */}