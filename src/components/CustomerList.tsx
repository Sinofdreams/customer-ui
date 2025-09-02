import { useCallback, useEffect, useState } from "react";
import { fetchCustomers, type Customer } from "../utils/api";
import type { CustomerGet } from "../Models/CustomerSearch";
import Pagination from "./Pagination/Pagination";
import CustomerTable from "./CustomerTable/CustomerTable";
import CustomerFilter from "./CustomerFilter/CustomerFilter";

const CustomerList = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [active, setActive] = useState<boolean | null>(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Sorting
  const [sortBy, setSortBy] = useState("name");
  const [isDescending, setIsDescending] = useState(false);

  // Pagination
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalContacts, setTotalContacts] = useState(0);

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const query: CustomerGet = {
        Search: search || undefined,
        Active: active ?? undefined,
        StartDate: startDate || undefined,
        EndDate: endDate || undefined,
        SortBy: sortBy,
        IsDescending: isDescending,
        PageNumber: pageNumber,
        PageSize: pageSize,
      };

      await fetchCustomers(query).then((res) => {
        if (res?.customers) {
          setCustomers(res?.customers);
          setTotalPages(res?.totalPages);
          setTotalContacts(res?.totalRecords);
        }
      });
    } finally {
      setLoading(false);
    }
  }, [
    active,
    endDate,
    isDescending,
    pageNumber,
    pageSize,
    search,
    sortBy,
    startDate,
  ]);

  useEffect(() => {
    loadData();
  }, [
    debouncedSearch,
    active,
    startDate,
    endDate,
    sortBy,
    isDescending,
    pageNumber,
    pageSize,
  ]);

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setIsDescending(!isDescending);
    } else {
      setSortBy(field);
      setIsDescending(false);
    }
    setPageNumber(1);
  };

  return (
    <div className="p-6">
      <h1 className="font-semibold text-5xl">
        Customer <span className="text-blue-400 bold">Search</span>
      </h1>
      <br />

      <CustomerFilter
        search={search}
        active={active}
        startDate={startDate}
        endDate={endDate}
        setSearch={setSearch}
        setActive={setActive}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
      />

      <CustomerTable
        pageSize={pageSize}
        handleSort={handleSort}
        loading={loading}
        customers={customers}
        sortBy={sortBy}
        isDescending={isDescending}
      />

      <Pagination
        pageNumber={pageNumber}
        totalPages={totalPages}
        pageSize={pageSize}
        totalContacts={totalContacts}
        setPageNumber={setPageNumber}
        setPageSize={setPageSize}
      />
    </div>
  );
};

export default CustomerList;
