import { useEffect , useState } from "react";


export default function Customcursor(){

  const [position,setposition] = useState({x:0,y:0});
  useEffect(()=>{
    const mouseMovehandler = (e) =>{
      setposition({x : e.clientX , y : e.clientY})
    };
    // add event listener
    window.addEventListener('mousemove',mouseMovehandler);
    //cleanup function
    return()=>window.removeEventListener('mousemove',mouseMovehandler);
  })



  return(
    <div className=" pointer-events-none fixed top-0 left-0 z-[9999]"
    style={{transform : `translate(${position.x - 40}px , ${position.y - 40}px)`}}>
    <div className="w-20 h-20 rounded-fiull bg-gradient-to-r from-pink-500 blur-3xl opacity-50"
    />

    </div>

  )
}
