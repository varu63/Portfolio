import OverlyMenu from "./OverlyMenu";
import { FiMenu } from "react-icons/fi";
import { useState } from "react";
import Logo from "../assets/Logo.png";
import { time } from "framer-motion";
import { useRef, useEffect } from "react";



export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setvisible] = useState(true);
  const [forcevisible , setforcevisible] = useState(false);

  const lastScrollY = useRef(0);
  const timerid = useRef(null);


  useEffect(() =>{
    const homesection = document.querySelector("#Home");
    const observer =  new IntersectionObserver(
      ([entry]) =>{
        if(entry.isIntersecting){
          setforcevisible(true);
          setvisible(true);
        }else{
          setforcevisible(false);

        }
      },{threshold:0.1}
    )
    if(homesection) observer.observe(homesection);
    return () =>{
      if(homesection)observer.unobserve(homesection);
    }
  } ,[])

  useEffect(() => {
    const handleScroll = () => {
  if (forcevisible) {
    setvisible(true)
    return
  }

  const currentScrollY = window.scrollY

  if (currentScrollY > lastScrollY.current) {
    // scrolling down → hide
    setvisible(false)
  } else {
    // scrolling up → show
    setvisible(true)

    if (timerid.current) clearTimeout(timerid.current)
    timerid.current = setTimeout(() => {
      setvisible(false)
    }, 3000)
  }

  lastScrollY.current = currentScrollY
}

  
    window.addEventListener("scroll",handleScroll ,{passive:true});
    return () => {window.removeEventListener("scroll",handleScroll);
      if(timerid.current)clearTimeout(timerid.current);


    }

  },[forcevisible]);

  return (
    <>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}>
        <div className=" flex items-center space-x-2">
          <img src={Logo} alt="logo" className="w-8 h-8" />
          <div className=" text-2xl font-bold text-white hidden sm:block">Varun</div>
        </div>

        <div className=" block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
          <button onClick={() => setMenuOpen(true)} className="text-white text-3xl focus:outline-none" aria-label=" open Menu">
            <FiMenu />
          </button>
        </div>


        <div className="hidden lg:block">
          <a href="#Contact" className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300">
            Reach Out
          </a>


        </div>

      </nav>
      <OverlyMenu isOpen = {menuOpen} onClose = {()=>setMenuOpen(false)} />
    </>
  )
}
