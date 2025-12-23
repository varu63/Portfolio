import { AnimatePresence ,motion } from "framer-motion";
import React ,{ useEffect, useMemo } from "react";


export default function IntroAnimastion({onFinish}){
  const greedings = useMemo(() => [

    "Hello", "नमस्ते", "Hola", "Bonjour",
      "Ciao", "Olá", "Здравствуйте",
      "Merhaba", "Γειά", "Hej", "Hallo", "Ram Ram"

  ] ,[]);
  const [index, setIndex] = React.useState(0);
  const[visible , setVisible] = React.useState(true);
  
  useEffect(()=>{
    if(index < greedings.length-1){
      const id = setInterval(()=>setIndex((i) => i+1) ,200);
      return () => clearInterval(id);
    }else{
      const timeout = setTimeout(()=>setVisible(false),800);
      return ()=> clearTimeout(timeout);
    }
  } ,[index , greedings.length]);

  return(
  <AnimatePresence onExitComplete={onFinish}>
    {visible && (
      <motion.div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white overflow-hidden"
      initial = {{y:0}}
      exit={{y:"-100%" ,transition:{duration:1.05 , ease:[0.22 ,1,0.36 ,1]}}}>
        <motion.h1 
        key={index}
        className=" text-5xl sm:text-7xl md:text-8xl font-bold"
        initial ={{opacity:0 , y:20}}
        animate ={{opacity:1, y:0}}
        exit ={{opacity:0 , y:-20}}
        transition={{duration:0.12}}>
          {greedings[index]}
        </motion.h1>
      </motion.div>
    )}

  </AnimatePresence>)


}
