import { CardItem } from '../CardItem/CardItem'
import * as SC from './card.stayled'

export const Card=({movies})=>{
 
    return<SC.MovieList>
          
    {movies?.results.map(({id,title,poster_path,vote_average,release_date})=>
    <CardItem key={id}
    id={id}
    title={title}
    poster_path={poster_path}
    vote_average={vote_average}
    release_date={release_date}/>)}
    </SC.MovieList>
}
// ({ movies }) — деструктуризация props.
// Родительский компонент передаёт нам пропс movies.
// Мы сразу достаём его из объекта props.
 {/* Тернарный оператор: условие ? да : нет Если poster_path существует,
используем постер с сервера TMDB.Если poster_path отсутствует,показываем нашу запасную картинку films.*/}
 {/* toFixed(1) округляет число до одного знака после точки.*/}