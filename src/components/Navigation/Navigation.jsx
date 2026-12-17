// NavLink создаёт ссылки для перехода между страницами.
import { NavLink } from "react-router-dom"
import navigation from '../../data/navigation.json'
import *as SC from './navigation.styled'


export const Navigation =()=>{
     return <SC.Nav>
         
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
{text} — текст ссылки. 
Обновление состояния сердечка при смене категории	🟡
Запрос деталей сериалов	🔴 Требует доработки
Пагинация Favorite	🔴 Требует доработки
Нажатие сердечка без перехода в FilmDetails	🔴 Требует доработки*/}