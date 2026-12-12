import { useState } from 'react'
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


function App() {
   return (
    <main className="bg-[#f3f4f8] text-[#38454F]">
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

export default App
