import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Pages/Home";
// import About from "./components/Pages/About";
// import Menu from "./components/Pages/Menu";
// import Deals from "./components/Pages/Deals";
// import Contact from "./components/Pages/Contact";
import NotFound from "./components/Pages/NotFound";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/menu" element={<Menu />} /> */}
        {/* <Route path="/deals" element={<Deals />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;