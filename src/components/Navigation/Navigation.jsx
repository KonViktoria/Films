// NavLink создаёт ссылки для перехода между страницами.
import { NavLink } from "react-router-dom"
import navigation from '../../data/navigation.json'
import *as SC from './navigation.styled'
import { GiFilmProjector } from "react-icons/gi";

export const Navigation =()=>{
     return <SC.Nav>
         <span><GiFilmProjector size={30} fill="gold" /> Films </span>
     <SC.NavList>
      {navigation.map(({id,text, href})=>
   <li key ={id}>
    <NavLink to={href}>{text}</NavLink>
      </li>
    )}
     </SC.NavList>
     </SC.Nav>
}
{/* Перебираем массив mainNavigation методом map().Для каждого объекта создаём отдельный li. */}
{/* NavLink создаёт ссылку.to={href} — адрес перехода.
{text} — текст ссылки. */}