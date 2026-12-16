import { NavLink } from "react-router-dom"

export const NotFound=()=>{
    return<>
     <h1>404 — Page Not Found</h1>
    <p>The page you are looking for does not exist!</p>
    <NavLink to='/'>GO HOME</NavLink>
    </>
}