import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Project from './sections/Project';
import Experince from"./sections/Experince";
import Testimonials  from "./sections/Testimonials";
import Contact from"./sections/Contact";
import Footer from"./sections/Footer";
import ParticlessBackground from"./components/ParticlessBackground";
import Customcursor from "./components/Customcursor";
import React from "react";
import IntroAnimastion from "./components/IntroAnimastion";



export default function App(){
  const [introDone , setIntroDone] = React.useState(false);
  return (
  <>
  {!introDone && <IntroAnimastion onFinish={()=> setIntroDone(true)}/>}
    {introDone && (
    

  <div className="relative gradient text-white">
    <Customcursor/>
 
    {/* <ParticlessBackground/> */}
    

    <Navbar/>
    <Home/>
    <About/>
    <Skills/>
    <Project/>
    <Experince/>
    <Testimonials/>
    <Contact/>
    <Footer/>


    
    </div>
    )}
    </>
    );
}
