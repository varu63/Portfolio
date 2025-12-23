import { useEffect ,useRef } from "react";


export default function ParticlessBackground (){
  const canvasRef = useRef(null);
  useEffect(()=>{
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    const particleCount = 50;
    // Particlecolors
    const colors = ["rgba(255,255,255,0.7)"];
    
    // create a particle
    class Particle{
      constructor(){
        this.x= Math.random() * canvas.width;
        this. y= Math.random()*canvas.height;
        this.radius= Math.random() * 2+1;
        this.color = colors[Math.floor(Math.random()*colors.length)];
        this.sppedX = (Math.random() - 0.5 )* 0.5;
        this.sppedY = (Math.random() - 0.5 )* 0.5;
      }
      // How to draw the particle on the canvas
      draw(){
        
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.radius,0,Math.PI *2);
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      //update particle position
      update(){
        this.x += this.sppedX;
        this.y += this.sppedY;
        //rap the particles when they go off screen
          if(this.x<0)this.x = canvas.width;
        if(this.x>canvas.width)this.x =0;
        if(this.y<0)this.y = canvas.height;
        if(this.y>canvas.height)this.y =0;
        this.draw();
      }
    }
    //create particles
    function createParticles(){
      particles= [];
      for(let i=0;i<particleCount;i++){
        particles.push(new Particle());
      }
    }
    //resize canvas
    function resize(){
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    }
    resize();
    window.addEventListener("resize",resize);
    //animate particles
    let animationid;
    function animate(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach((p) => p.update());
      animationid = requestAnimationFrame(animate);
    }
    animate();
    //cleanup function
    return() =>{
      cancelAnimationFrame(animationid);
      window.removeEventListener("resize",resize);
    }
     
  },[])
    return(

      <canvas
      ref={canvasRef}
       className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
      </canvas>
    )
}
