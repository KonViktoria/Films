
export const Form=({handelSubmit,name,handelInput,clearInut,ref})=>{
     
    return<form onSubmit={handelSubmit}>
    <input
    type='text'
    value={name}
    onChange={handelInput}
    ref={ref}
    />
    <button type='submit'>Search
    </button>
    <button type='button' onClick={clearInut}>Clear</button>
    </form>
}
// Компонент получает данные и функции от родителя Movie.
// При отправке формы вызывается handelSubmit.
 // value связывает значение input
 // с состоянием name родительского компонента.
    // ref позволяет получить доступ к настоящему DOM-элементу input.