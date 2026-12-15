
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import { HelmetProvider } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Shows from "./pages/Shows";
import UhvatiRitam from "./pages/UhvatiRitam";
import GlazbenaOrdinacija from "./pages/GlazbenaOrdinacija";
import GlazbeniRingispil from "./pages/GlazbeniRingispil";
import ZvuciMogaKraja from "./pages/ZvuciMogaKraja";
import GlazbenaKarta from "./pages/GlazbenaKarta";
import Galerija from "./pages/Galerija";
import Blog from "./pages/Blog";
import BlogSingle from "./pages/BlogSingle";
import Dogadjanja from "./pages/Dogadjanja";
import Kviz from "./pages/Kviz";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    if (pathname === "/kontakt" && hash === "#kontakt-obrazac") {
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename="/mrojko">
        <ScrollToTop />
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="/o-meni" element={<About />} />
            <Route path="/emisije" element={<Shows />} />

            <Route
              path="/emisije/uhvati-ritam-uz-domagoja-rojka"
              element={<UhvatiRitam />}
            />

            <Route
              path="/emisije/glazbena-ordinacija"
              element={<GlazbenaOrdinacija />}
            />

            <Route
              path="/emisije/glazbeni-ringispil"
              element={<GlazbeniRingispil />}
            />

            <Route
              path="/emisije/zvuci-moga-kraja"
              element={<ZvuciMogaKraja />}
            />

            <Route path="/karta" element={<GlazbenaKarta />} />
            <Route path="/galerija" element={<Galerija />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogSingle />} />
            <Route path="/dogadjanja" element={<Dogadjanja />} />
            <Route path="/kviz" element={<Kviz />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
