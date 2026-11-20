
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Shows from "./pages/Shows";
import UhvatiRitam from "./pages/UhvatiRitam";
import GlazbenaOrdinacija from "./pages/GlazbenaOrdinacija";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/o-meni" element={<About />} />
          <Route path="/emisije" element={<Shows />} />
          <Route path="/emisije/uhvati-ritam" element={<UhvatiRitam />} />
          <Route path="/emisije/glazbena-ordinacija"element={<GlazbenaOrdinacija />} />
          </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
