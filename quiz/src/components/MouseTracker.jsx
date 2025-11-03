import React, { useEffect, useRef } from 'react'

export default function MouseTracker() {

    const tracker = useRef(null);

    useEffect(()=>{
        const move = (e)=>{
            tracker.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        }
    
        
        window.addEventListener("mousemove", move);

        const cleanup = () => {
            window.removeEventListener("mousemove", move);
        }

        return cleanup

    },[])


    return (
        <div ref={tracker} className="mouse-tracker"></div>
    )
}
