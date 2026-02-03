import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import WhyChoose from "./components/WhyChoose";
import Industries from "./components/Industries";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = ()=>{

  return(
    <div className="min-h-screen bg-white">
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Products/>
        <WhyChoose/>
        <Industries/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  )
}

export default App;