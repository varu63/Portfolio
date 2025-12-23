import { FaJava ,FaJs ,FaReact} from "react-icons/fa";
import {SiN8N ,SiPython ,SiFastapi ,SiTailwindcss,SiDocker ,SiSpringboot ,SiDjango ,SiMysql } from "react-icons/si";
import {motion, noop, useMotionValue} from "framer-motion";
import { useState , useRef, useEffect} from "react";


export default  function Skills(){
  const skills = [
    { icon: <FaJava />, name: "Java" },
    { icon: <FaReact />, name: "React" },
    { icon: <FaJs />, name: "Js" },
    { icon: <SiSpringboot />, name: "Springboot" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <SiPython />, name: "Python" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <SiDjango />, name: "Django" },
    { icon: <SiMysql />, name: "Mysql" },
    {icon : <SiN8N /> ,name:"N8N"},
  

  ];
  const repeated =[...skills , ...skills];

  const[dir , setDir] = useState(-1);
  const[active , setActive] =useState(false);
  const sectonRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);
  const x = useMotionValue(0);

  useEffect(()=>{
    const el = sectonRef.current;
    if(!el) return ;

    const io = new IntersectionObserver(([entry])=>{
      setActive(entry.isIntersecting  && entry.intersectionRatio > 0.1);
    }, {threshold :[0.1]})

    io.observe(el);
    return () => io.disconnect();

  } ,[])


  useEffect(()=> {
    if(!active) return;

    const onwheel = (e) => setDir(e.deltaY >0 ? -1:1);
    const onTouchstart = (e) => (touchY.current = e.touches[0].clientY);
    const onTouchMove =(e) =>{
      if(touchY.current == null) return;

      const delta = e.touches[0].clientY -touchY.current;
      setDir(delta >0 ? 1:-1);
      touchY.current = e.touches[0].clientY;

    };
    window.addEventListener('wheel' ,onwheel , {passive :true});
    window.addEventListener('touchstart' ,onTouchstart , {passive :true});
    window.addEventListener('touchmove' ,onTouchMove , {passive :true});
    return () =>{
      window.removeEventListener('wheel' , onwheel);
      window.removeEventListener('touchstart' , onTouchstart);
      window.removeEventListener('touchmove' , onTouchMove);
    }
  },[active])


useEffect(() =>{
  let id ;
  let last = performance.now();
  const speed = 80;
  const tick = (now) => {

    const dt=(now-last)/1000;
    last = now;
    let next = x.get() + speed*dir*dt;
    const loop = trackRef.current?.scrollWidth/2 || 0 ;

    if(loop){
      if(next <= -loop) next += loop;
      if(next >=0) next -= loop;

    }
    x.set(next);
    id = requestAnimationFrame(tick);

  }
  id = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(id);
} ,[dir , x])


  return(
  <section id="skills" ref={sectonRef} className=" h-1/2 w-full pb-8 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden">
     
     <div className="absolute top-1/4 left-0 w-[300px] h-[300px]">
      <div  className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via[#00bf8f] to-[#1cd8d2]
      opacity-20 blur-[120px] animate-pluse"/>
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via[#00bf8f] to-[#1cd8d2]
      opacity-20 blur-[120px] animate-pluse delay-500"/>
     </div>

     <motion.h2 className="text-4xl mt-5 sm:text-5xl  font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#302b63] via[#00bf8f] to-[#1cd8d2] z-10"
     initial = {{opacity:0 ,y:-30}}
     whileInView={{opacity:1 ,y:0}}
     transition={{duration:0.5 , delay:0.1}}>
      My Skills
      </motion.h2>


      <motion.p className="mt-2 mb-8 text-white/90 text-base sm:text-lg z-10"
      initial ={{opacity:0 , y:-10}}
      whileInView={{opacity:1 , y:0 }}
      transition={{duration:0.5 ,delay:0.1}}>
        Modern Applications | Modern Technologices
      </motion.p>

      
      <div className="relative w-full overflow-hidden">
        
        <motion.div ref={trackRef}
        style={{
          x, whiteSpace : "nowrap" , willChange :"transform"
        }} 
        className="flex gap-10 text-6xl text-[#1cd8d2]">

         {repeated.map((s,i) =>
         <div key={i} className="flex flex-col items-center gap-2 min-w-[120px]"
         aria-label={s.name}
         title={s.name}>

          <span className="hover:scale-125 transition-transform duration-300">
            {s.icon}
          </span>
          <p className="text-sm">
            {s.name}
           </p>

         </div>
        )}

        </motion.div>

      </div>

  </section>
    
  )
}
