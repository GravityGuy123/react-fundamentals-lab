// ✅ Variant 1: Background changes by every hour

// Here the background changes dynamically based on the exact hour (0–23).
// Each hour maps to a different color.


"use client"

import UseStateHero from "@/components/use-state/Hero";
import { useEffect, useState } from "react";

export default function UseStatePage() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const hour = time.getHours();

    const hourColors = [
        "bg-slate-900",         // 0
        "bg-gray-800",          // 1
        "bg-gray-700",          // 2
        "bg-gray-600",          // 3
        "bg-indigo-900",        // 4
        "bg-indigo-700",        // 5
        "bg-yellow-300",        // 6
        "bg-yellow-400",        // 7
        "bg-yellow-500",        // 8
        "bg-sky-400",           // 9
        "bg-sky-500",           // 10
        "bg-blue-500",          // 11
        "bg-blue-600",          // 12
        "bg-teal-500",          // 13
        "bg-green-500",         // 14
        "bg-green-600",         // 15
        "bg-lime-500",          // 16
        "bg-orange-400",        // 17
        "bg-orange-500",        // 18
        "bg-red-500",           // 19
        "bg-rose-600",          // 20
        "bg-purple-700",        // 21
        "bg-purple-800",        // 22
        "bg-slate-800",         // 23
    ];

    const bgClass = hourColors[hour];

    return (
        <section className={`min-h-screen ${bgClass} transition-colors duration-500`}>
            {/* Live Time */}
            <div className="flex justify-center items-center py-6">
                <div className="bg-black/40 text-white px-4 py-2 rounded-lg">
                    Current time: {time.toLocaleTimeString()}
                </div>
            </div>

            {/* Hero Section */}
            <div>
                <UseStateHero />
            </div>
        </section>
    );
}






// ✅ Variant 2: Background changes by time of day

// Morning: 5am – 11am
// Afternoon: 12pm – 4pm
// Evening: 5pm – 8pm
// Night: 9pm – 4am



// export default function UseStatePage() {
//     const [time, setTime] = useState(new Date());

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setTime(new Date());
//         }, 1000);

//         return () => clearInterval(timer);
//     }, []);

//     const hour = time.getHours();

//     let bgClass = "bg-slate-900"; // default (night)

//     if (hour >= 5 && hour < 12) {
//         bgClass = "bg-yellow-400"; // Morning
//     } else if (hour >= 12 && hour < 17) {
//         bgClass = "bg-blue-500"; // Afternoon
//     } else if (hour >= 17 && hour < 21) {
//         bgClass = "bg-orange-500"; // Evening
//     } else {
//         bgClass = "bg-indigo-900"; // Night
//     }

//     return (
//         <section className={`min-h-screen ${bgClass} transition-colors duration-500`}>
//             {/* Live Time */}
//             <div className="flex justify-center items-center py-6">
//                 <div className="bg-black/40 text-white px-4 py-2 rounded-lg">
//                     Current time: {time.toLocaleTimeString()}
//                 </div>
//             </div>

//             {/* Hero Section */}
//             <div>
//                 <UseStateHero />
//             </div>
//         </section>
//     );
// }