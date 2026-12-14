


export const checkFavorite=(id,funck,filter)=>{
const storeg=JSON.parse(localStorage.getItem(filter)) ?? {results:[]}
const findFavorite=storeg.results.find((movie=>movie.id===Number(id)))
if(!findFavorite){
   funck(false)
}
else{
   funck(true)
}
}