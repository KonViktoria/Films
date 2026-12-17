import { Navigation } from "../Navigation/Navigation"
import *as SC from './header.styled'
import {Filter} from "../Filter/Filter"
import { GiFilmProjector } from "react-icons/gi";
export const Header=()=>{
    return <SC.Header>
        <div><GiFilmProjector size={30} fill="gold" /> Films </div>
              <Navigation/>
              <Filter/>
           </SC.Header>
}

 {/* Внутри HTML-тега header вызываем компонент Navigation.
            Именно он создаст ссылки для перехода между страницами. */}