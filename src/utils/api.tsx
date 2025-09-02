/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import type { CustomerGet } from "../Models/CustomerSearch";
import { handleError } from "../helpers/ErrorHandler";

const API_URL = import.meta.env.VITE_API_URL;

export interface Customer {
  id: number;
  fullName: string;
  email: string;
  createdDate: string;
  status: "Active" | "Inactive";
  countryCode?: string;
}

export interface CustomerResponse {
  totalRecords: number;
  page: number;
  pageSize: number;
  totalPages: number;
  customers: Customer[];
}

export const fetchCustomers = async (
  params: CustomerGet
): Promise<CustomerResponse> => {
  try {
    console.log(params.EndDate);
    const response = await axios.get(API_URL!, { params });
    const mappedCustomers: Customer[] = response.data.customers.map(
      (c: any, index: number) => ({
        id: c.id ?? index,
        fullName: c.name,
        email: c.email,
        createdDate: c.createdDate,
        status: c.isActive ? "Active" : "Inactive",
        countryCode: c.countryCode,
      })
    );

    return {
      totalRecords: response.data.totalRecords,
      page: response.data.page,
      pageSize: response.data.pageSize,
      totalPages: response.data.totalPages,
      customers: mappedCustomers,
    };
  } catch (error: any) {
    console.error("Error fetching customers:", error);
    handleError(error);
    throw error;
  }
};
