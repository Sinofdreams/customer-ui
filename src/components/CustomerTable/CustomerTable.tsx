import type { Customer } from "../../utils/api";

interface Props {
  pageSize: number;
  loading: boolean;
  sortBy: string;
  isDescending: boolean;
  customers: Customer[];
  handleSort: (column: string) => void;
}

const CustomerTable = ({
  pageSize,
  loading,
  sortBy,
  isDescending,
  customers,
  handleSort,
}: Props) => {
  return (
    <>
      {/* Table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right">
          <thead className="text-xs text-gray-700 uppercase bg-blue-300 ">
            <tr>
              <th
                className="cursor-pointer px-6 py-2"
                onClick={() => handleSort("name")}
              >
                Name{" "}
                <span
                  className={`ml-1 ${
                    sortBy === "name"
                      ? "text-blue-700"
                      : "text-gray-400 opacity-50"
                  }`}
                >
                  {sortBy === "name" ? (isDescending ? "▼" : "▲") : "↕"}
                </span>
              </th>

              <th
                className="cursor-pointer px-6 py-2"
                onClick={() => handleSort("email")}
              >
                Email{" "}
                <span
                  className={`ml-1 ${
                    sortBy === "email"
                      ? "text-blue-700"
                      : "text-gray-400 opacity-50"
                  }`}
                >
                  {sortBy === "email" ? (isDescending ? "▼" : "▲") : "↕"}
                </span>
              </th>

              <th className="px-6 py-2">Status</th>

              <th
                className="cursor-pointer px-6 py-2"
                onClick={() => handleSort("country")}
              >
                Country{" "}
                <span
                  className={`ml-1 ${
                    sortBy === "country"
                      ? "text-blue-700"
                      : "text-gray-400 opacity-50"
                  }`}
                >
                  {sortBy === "country" ? (isDescending ? "▼" : "▲") : "↕"}
                </span>
              </th>

              <th
                className="cursor-pointer px-6 py-2"
                onClick={() => handleSort("createdDate")}
              >
                Created{" "}
                <span
                  className={`ml-1 ${
                    sortBy === "createdDate"
                      ? "text-blue-700"
                      : "text-gray-400 opacity-50"
                  }`}
                >
                  {sortBy === "createdDate" ? (isDescending ? "▼" : "▲") : "↕"}
                </span>
              </th>
            </tr>
          </thead>
          <tbody
            className={loading ? "animate-pulse" : ""}
            style={{ minHeight: `${pageSize * 48}px` }}
          >
            {loading ? (
              // Render skeleton rows
              Array.from({ length: pageSize }).map((_, i) => (
                <tr
                  key={`skeleton-${i}`}
                  className="bg-white border-b border-blue-200 animate-pulse"
                >
                  {/* Name */}
                  <td className="px-6 py-2">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                  </td>
                  {/* Email */}
                  <td className="px-6 py-2">
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </td>
                  {/* Status */}
                  <td className="px-6 py-2">
                    <div className="h-4 bg-gray-200 rounded w-10"></div>
                  </td>
                  {/* Country */}
                  <td className="px-6 py-2">
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                  </td>
                  {/* Created */}
                  <td className="px-6 py-2">
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </td>
                </tr>
              ))
            ) : customers.length === 0 ? (
              <>
                <tr>
                  <td colSpan={5} className="text-center p-4">
                    No records found
                  </td>
                </tr>
                {Array.from({ length: pageSize - 1 }).map((_, i) => (
                  <tr key={`empty-${i}`} className="bg-white ">
                    <td colSpan={5} className="px-6 py-2">
                      &nbsp;
                    </td>
                  </tr>
                ))}
              </>
            ) : (
              <>
                {customers.map((c) => (
                  <tr
                    key={c.id}
                    className="bg-white border-b border-blue-200 hover:bg-blue-50"
                  >
                    <th
                      scope="row"
                      className="px-6 py-2 font-medium text-gray-900 whitespace-nowrap"
                    >
                      {c.fullName}
                    </th>
                    <td className="px-6 py-2">{c.email}</td>
                    <td className="px-6 py-2">
                      {c.status === "Active" ? (
                        <span
                          className="inline-block w-3 h-3 rounded-full bg-green-500"
                          title="Active"
                        ></span>
                      ) : (
                        <span
                          className="inline-block w-3 h-3 rounded-full bg-red-500"
                          title="Inactive"
                        ></span>
                      )}
                    </td>
                    <td className="px-6 py-2">{c.countryCode}</td>
                    <td className="px-6 py-2">
                      {c.createdDate
                        ? new Date(c.createdDate).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))}
                {Array.from({ length: pageSize - customers.length }).map(
                  (_, i) => (
                    <tr key={`empty-${i}`} className="bg-white ">
                      <td colSpan={5} className="px-6 py-2">
                        &nbsp;
                      </td>
                    </tr>
                  )
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CustomerTable;
