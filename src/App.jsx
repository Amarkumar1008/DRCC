import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import AllColleges from "./pages/AllColleges";  // ✅ Import AllColleges page
import Registration from "./pages/Registration";
import Enquiry from "./pages/Enquiry"; // ✅ keep only this



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/colleges" element={<AllColleges />} /> {/* ✅ New Route */}
      </Routes>
    </Router>
  );
}

export default App;
