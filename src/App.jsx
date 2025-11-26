import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import About from "./pages/About";
import { Service } from "./pages/Service";

import Homes from "./pages/Homes";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homes />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
