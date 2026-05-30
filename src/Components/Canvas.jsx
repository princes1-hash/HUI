import React from 'react';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'
  gsap.registerPlugin(ScrollTrigger)

const Canvas = () => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const imgsRef = useRef([]);

  const frames = useRef({
    currentIndex: 1,
    MaxIndex: 382
  })

  useEffect(() => {
    const canvas = canvasRef.current;
 
    if (!canvas) return;

    contextRef.current = canvas.getContext("2d")
  let imagesloaded = 0;

    function preloadImgs() {
    for (var i = 1; i <= frames.current.MaxIndex; i++) {
      const imgURL = `./Extractedimg/frame_${i.toString().padStart(4, "0")}.jpeg`;
      const img = new Image();
      img.src = imgURL;
      img.onload = () => {
        imagesloaded++;
      
        if (imagesloaded === frames.current.MaxIndex) {
          loadImg(frames.current.currentIndex);
        }
      };
 imgsRef.current[i] = img;
    }
  }
  
  

    preloadImgs();
  }, []);

  useGSAP(()=>{
  var tl=gsap.timeline({
    scrollTrigger:{
       trigger: ".parent",
       scroller:"body",
        start: "top top",
        end: "bottom bottom",
        scrub: 2, 
        markers: false,
    }
  })
  tl.to(frames.current,{
    currentIndex:frames.current.MaxIndex,
    onUpdate:function(){
      loadImg(Math.floor(frames.current.currentIndex))
    }

  })
  })
  function loadImg(index) {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    const img = imgsRef.current[index];
    if (index >= 0 && index <= frames.current.MaxIndex) {
      const img = imgsRef.current[index];
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const scaleX = canvas.width / img.width;
      const scaleY = canvas.height / img.height;
      const scale = Math.max(scaleX, scaleY);

      const newWidth = img.width * scale;
      const newHeight = img.height * scale;

      const offsetX = (canvas.width - newWidth) / 2;
      const offsetY = (canvas.height - newHeight) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.imageSmoothingQuality = "high";
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);

      frames.current.currentIndex = index;
    }
  }

return (
    <div className='w-full bg-zinc-900'>
      <div className='w-full relative parent h-[700vh]'>
        <div className='sticky top-0 left-0 w-full h-screen'>
          <canvas ref={canvasRef} id='frame' className='w-full h-screen'></canvas>
        </div>
      </div>
    </div>
  );
};

export default Canvas;