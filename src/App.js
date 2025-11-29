// Sélection des éléments
const modal = document.getElementById("myModal");
const btn = document.getElementById("openModalBtn");
const span = document.querySelector(".close");

// Ouvrir la modale
btn.onclick = function() {
  modal.style.display = "block";
}

// Fermer la modale en cliquant sur la croix
span.onclick = function() {
  modal.style.display = "none";
}

// Fermer la modale en cliquant en dehors du contenu
window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
}

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import MentionsLegales from "./pages/MentionsLegales";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
