import React from "react";
import { LeftArrow, RightArrow } from "../../assets/icons";

interface PaginationProps {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  paginate: (pageNumber: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  itemsPerPage,
  totalItems,
  paginate,
}) => {
  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalItems / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center mt-4">
      {currentPage > 1 && (
        <button onClick={() => paginate(currentPage - 1)}>
          <LeftArrow />
        </button>
      )}

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => paginate(number)}
          className={`mx-2 font-medium ${
            number === currentPage
              ? "bg-pink-600 text-white"
              : "bg-pink-100 text-pink-600"
          } px-3 py-2 rounded-md hover:bg-pink-600 hover:text-white`}
        >
          {number}
        </button>
      ))}

      {currentPage < pageNumbers.length && (
        <button onClick={() => paginate(currentPage + 1)}>
          <RightArrow />
        </button>
      )}
    </div>
  );
};

export default Pagination;
