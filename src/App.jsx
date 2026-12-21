import { HashRouter, Routes, Route } from "react-router-dom";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Advantages from "./components/Advantages";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import logo from "./assets/logo.png";

function HomePage() {
  return (
    <main className="bg-[#f3f4f8] text-[#38454F]">
      <img
        src={logo}
        alt=""
        aria-hidden
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          pointer-events-none select-none
          z-40
          w-[140vw] max-w-[920px] md:w-[40vw] md:max-w-[1080px]
          object-contain
          brightness-0
          opacity-[0.05] md:opacity-[0.07]"
      />
      <Header />
      <Hero />
      <About />
      {/* <Products /> */}
      <Process />
      <Gallery />
      <Advantages />
      <Reviews />
      <Contacts />
      <Footer />
    </main>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;