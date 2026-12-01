import Iframe from "react-iframe"

export const VideoPlyer=({videos})=>{
    return <ul>
{videos.map(({id,key,name})=>
<li key={id} loading="lazy ">
    <Iframe title={name}
    url={`https://www.youtube.com/embed/${key}?rel=0&showinfo=0&autoplay=1`}
    width="100%"
    height="320px"
    overflow="cover"
    />
</li>)}
    </ul>
}