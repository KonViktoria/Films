import { Outlet } from "react-router-dom"
import{Header} from '../Header/Header'
import {Footer} from '../Footer/Footer'

export const Layout =()=>{
    return <>
    <Header/>
    <Outlet/>
   <Footer/>
    </>
}
// Это место для отображения вложенных страниц.
  //Здесь будет отображаться текущая страница <Outlet/>