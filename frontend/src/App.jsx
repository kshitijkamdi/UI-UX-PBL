import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./components/homepage.jsx";
import Hardika1Portfolio from "./components/hardika1.jsx";
import Ekansh1Portfolio from "./components/ekansh1.jsx";
import AashrayPortfolio from "./components/aashray.jsx";
import Kshitij1Portfolio from "./components/kshitij1.jsx";

const App = () => {
  return (
    <div>
      <ToastContainer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio/1" element={<Hardika1Portfolio />} />
        <Route path="/portfolio/2" element={<Kshitij1Portfolio />} />
        <Route path="/portfolio/3" element={<Ekansh1Portfolio />} />
        <Route path="/portfolio/4" element={<AashrayPortfolio />} />
      </Routes>
    </div>
  );
};

export default App;
