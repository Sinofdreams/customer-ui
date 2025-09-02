interface Props {
  pageNumber: number;
  totalPages: number;
  pageSize: number;
  totalContacts: number;
  setPageNumber: (pageNumber: number) => void;
  setPageSize: (pageSize: number) => void;
}

const Pagination = ({
  pageNumber,
  totalPages,
  pageSize,
  totalContacts,
  setPageNumber,
  setPageSize,
}: Props) => {
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 7) {
      // Show all if pages are few
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (pageNumber > 4) {
        pages.push("...");
      }

      // Show current, prev and next
      for (
        let i = Math.max(2, pageNumber - 1);
        i <= Math.min(totalPages - 1, pageNumber + 1);
        i++
      ) {
        pages.push(i);
      }

      if (pageNumber < totalPages - 3) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav
      className="flex items-center flex-column flex-wrap md:flex-row justify-between pt-4"
      aria-label="Table navigation"
    >
      {/* Showing x-y of total */}
      <span className="text-sm font-normal text-gray-500 mb-4 md:mb-0 block w-full md:inline md:w-auto">
        <span className="font-semibold text-gray-900">{totalContacts}</span>{" "}
        contacts
      </span>
      {/* Pagination Controls */}
      <ul className="inline-flex -space-x-px rtl:space-x-reverse text-sm h-8">
        {/* Prev button */}
        <li>
          <button
            onClick={() => setPageNumber(pageNumber - 1)}
            disabled={pageNumber === 1}
            className={`flex items-center justify-center px-3 h-8 ms-0 leading-tight border border-gray-300 rounded-s-lg 
              ${
                pageNumber === 1
                  ? "text-gray-300 bg-gray-100 cursor-not-allowed"
                  : "text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700"
              }`}
          >
            Previous
          </button>
        </li>

        {/* Page numbers with truncation */}
        {getPageNumbers().map((num, idx) => (
          <li key={idx}>
            {num === "..." ? (
              <span className="flex items-center justify-center px-3 h-8 text-gray-400">
                ...
              </span>
            ) : (
              <button
                onClick={() => {
                  console.log(num);
                  console.log(idx);
                  setPageNumber(Number(num));
                }}
                aria-current={pageNumber === num ? "page" : undefined}
                className={`flex items-center justify-center px-3 h-8 border border-gray-300 
                  ${
                    pageNumber === num
                      ? "text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700"
                      : "text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700"
                  }`}
              >
                {num}
              </button>
            )}
          </li>
        ))}

        {/* Next button */}
        <li>
          <button
            onClick={() => setPageNumber(pageNumber + 1)}
            disabled={pageNumber === totalPages}
            className={`flex items-center justify-center px-3 h-8 leading-tight border border-gray-300 rounded-e-lg 
              ${
                pageNumber === totalPages
                  ? "text-gray-300 bg-gray-100 cursor-not-allowed"
                  : "text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700"
              }`}
          >
            Next
          </button>
        </li>
      </ul>
      {/* Page size dropdown */}
      <div className="flex items-center ml-4">
        <select
          className="px-1 h-8 border border-gray-300 mr-2"
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPageNumber(1);
          }}
        >
          {[10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span>rows per page</span>
      </div>
    </nav>
  );
};

export default Pagination;
