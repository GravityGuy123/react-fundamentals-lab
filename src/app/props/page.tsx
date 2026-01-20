"use client"

import Hero from "@/components/props/Hero";
import { useEffect, useState } from "react";

export default function PropsPage() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
        setTime(new Date());
        }, 1000);
        return () => clearInterval(timer); // Cleanup
    }, []);

  return (
    <section>
      {/* Live Time */}
      <div className="flex justify-center items-center mt-4- my-5">
          <div className="bg-violet-600 text-white p-2 rounded-lg">Current time: {time.toLocaleTimeString()}</div>
      </div>
        
      {/* Hero Section */}
      <Hero />
    </section>
  );
}