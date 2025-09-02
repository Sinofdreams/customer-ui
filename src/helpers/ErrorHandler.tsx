/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { toast } from "react-toastify";

export const handleError = (error: any) => {
  if (axios.isAxiosError(error)) {
    console.log(error);
    if (error.request) {
      toast.warning("Server Error: " + error.message);
    } else if (error.response) {
      toast.warning("Server Error: " + error.message);
    } else {
      toast.warning("Other Error: " + error.message);
    }
  }
};
