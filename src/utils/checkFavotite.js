


export const checkFavorite=(id,funck)=>{
const storeg=JSON.parse(localStorage.getItem('favorite')) ?? {results:[]}
const findFavorite=storeg.results.find((movie=>movie.id===Number(id)))
if(!findFavorite){
   funck(false)
}
else{
   funck(true)
}
}