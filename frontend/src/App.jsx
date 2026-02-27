import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Assignments from "./pages/Assignments";
import AssignmentDetails from "./pages/AssignmentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Assignments />} />
        <Route path="/assignment/:id" element={<AssignmentDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
