import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import PolicyDetails from "./pages/PolicyDetails";
import PremiumPayment from "./pages/PremiumPayment";
import Claims from "./pages/Claims";

function App() {
  return (
    <div>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/policy" element={<PolicyDetails />} />
          <Route path="/payment" element={<PremiumPayment />} />
          <Route path="/claims" element={<Claims />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;