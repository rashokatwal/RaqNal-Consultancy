import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ReactPaginate from 'react-paginate';
// import React from 'react';

const PaginationSection = ({ pageCount, onPageChange, forcePage }) => {
  return (
    <div className="flex justify-center mt-6">
      <ReactPaginate
        previousLabel={<FontAwesomeIcon icon="fa-solid fa-chevron-left" />}
        nextLabel={<FontAwesomeIcon icon="fa-solid fa-chevron-right" />}
        breakLabel={"..."}
        pageCount={pageCount}
        marginPagesDisplayed={2}
        pageRangeDisplayed={3}
        onPageChange={onPageChange}
        forcePage={forcePage}
        containerClassName={"pagination flex space-x-2 items-center text-sm mb-2 mt-1"}
        pageClassName={"px-2"}
        pageLinkClassName={"text-gray-400 font-semibold hover:text-(--secondary-color) duration-200 cursor-pointer"}
        activeClassName={"active-page bg-(--secondary-color) duration-200 font-semibold"}
        activeLinkClassName={"text-white hover:text-white font-semibold"}
        previousClassName={"px-2 cursor-pointer text-(--secondary-color) font-semibold"}
        nextClassName={"px-2 cursor-pointer text-(--secondary-color) font-semibold"}
        disabledClassName={"opacity-50 cursor-not-allowed"}
        breakClassName={"px-2 text-gray-500"}
      />
    </div>
  );
};

export default PaginationSection;