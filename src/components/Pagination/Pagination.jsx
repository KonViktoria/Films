import ReactPaginateModule from 'react-paginate';
const ReactPaginate = ReactPaginateModule.default;
import "./pagination.css"


function PaginatedItems({ setPageNumber, totalPages, currentPage, movieName }) {

const handlePageClick=(event)=>{

  
 setPageNumber(
 movieName? {
    pageNumber:event.selected+1,
    movieName :movieName
 }:{
    pageNumber:event.selected+1,
 }
)
}



  return (
     <div>
      <ReactPaginate
        pageCount={totalPages}
        forcePage={currentPage}
        onPageChange={handlePageClick}
        breakLabel="..."
        nextLabel="next >"
        previousLabel="< previous"
        renderOnZeroPageCount={null}
        pageRangeDisplayed={2}
        marginPagesDisplayed={4}
        containerClassName="pagination"
        activeClassName="active"
        breakClassName="item"
        breakLinkClassName="link"
        pageClassName="item"
        pageLinkClassName="link"
        previousClassName="item"
        previousLinkClassName="link"
        nextClassName="item"
        nextLinkClassName="link"
      />
      
      

      </div>

  );
}
export default PaginatedItems

