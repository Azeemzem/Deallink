import React from "react";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex justify-between items-center px-4 py-4 bg-[#FFF8F4] rounded-b-xl w-full text-sm">
      <span className="text-[#1C1C1C] font-medium">
        Page {currentPage} of {totalPages}
      </span>

      <div className="flex gap-2">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className={`flex items-center gap-1 px-4 py-[6px] border text-sm rounded-md font-medium ${
            currentPage === 1
              ? "bg-white text-gray-400 border-gray-300 cursor-not-allowed"
              : "bg-white text-[#1C1C1C] border-[#E0E0E0] hover:bg-[#f2f2f2]"
          }`}
        >
          <IoIosArrowRoundBack className="text-lg" />
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`flex items-center gap-1 px-4 py-[6px] border text-sm rounded-md font-medium ${
            currentPage === totalPages
              ? "bg-white text-gray-400 border-gray-300 cursor-not-allowed"
              : "bg-white text-[#1C1C1C] border-[#E0E0E0] hover:bg-[#f2f2f2]"
          }`}
        >
          Next
          <IoIosArrowRoundForward className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
