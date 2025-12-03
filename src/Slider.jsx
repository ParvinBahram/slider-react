import { useEffect, useRef, useState } from "react";


export default function Slider(){
    const imgs = useRef(["../public/images/1.jpg", "./images/2.jpeg", "./images/3.jpeg", "./images/4.jpg", "./images/5.jpg"])
    const [index, SetIndex] = useState(0);
    
    
    const next = (i)=>{
        SetIndex((prev) => (prev + 1) % imgs.current.length)
    }

    const previous = (i)=>{
        SetIndex((prev) => (prev - 1 +imgs.current.length) % imgs.current.length);
    }

    useEffect(()=>{
        const interval = setInterval( next , 3000);
        return ()=> clearInterval(interval);
    }, [])

    return (
        <div className=" h-100 w-100 mx-auto relative">
            <button onClick={next} className="text-4xl absolute left-1 top-1/2 transform -translate-y-1/2 text-white bg-white/50">&lt;</button>
                <img src={imgs.current[index]} alt="" className="w-full h-full" />
            <button onClick={previous} className="text-4xl  absolute right-1 top-1/2 transform -translate-y-1/2 text-white  bg-white/50 h-10 ">&gt;</button>
        </div>
    ) 
    
}