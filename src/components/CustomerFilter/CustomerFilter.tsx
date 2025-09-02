interface Props {
  search: string;
  active: boolean | null;
  startDate: string;
  endDate: string;
  setSearch: (searchValue: string) => void;
  setActive: (active: boolean | null) => void;
  setStartDate: (date: string) => void;
  setEndDate: (date: string) => void;
}

const CustomerFilter = ({
  search,
  active,
  startDate,
  endDate,
  setSearch,
  setActive,
  setStartDate,
  setEndDate,
}: Props) => {
  return (
    <>
      <div className="grid grid-cols-6 gap-4 mb-4">
        <input
          type="text"
          placeholder="Search for name or email"
          className="col-span-3 p-2 ps-5 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="p-1 ps-5 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
          value={active === null ? "" : active ? "Active" : "Inactive"}
          onChange={(e) => {
            const value = e.target.value;
            if (value === "Active") setActive(true);
            else if (value === "Inactive") setActive(false);
            else setActive(null);
          }}
        >
          <option value="">Status: All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <input
          type="date"
          className="border p-2 rounded"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>
    </>
  );
};

export default CustomerFilter;
