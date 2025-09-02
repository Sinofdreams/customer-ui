import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import CustomerPage from "./pages/customer";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/customer" />} />
          <Route path="/customer" element={<CustomerPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
