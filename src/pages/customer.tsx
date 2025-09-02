import React from "react";
import CustomerList from "../components/CustomerList";
import { ToastContainer } from "react-toastify";

const CustomerPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <CustomerList />
      <ToastContainer />
    </div>
  );
};

export default CustomerPage;
