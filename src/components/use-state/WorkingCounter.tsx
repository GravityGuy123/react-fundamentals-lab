import { useState } from "react"

export default function WorkingCounter() {
    const [count, setCount] = useState(20)

    return (
        <aside className="flex flex-col items-center">
            {/* <h2 className="text-2xl font-bold mb-4">Working Counter Component</h2> */}
            <p className="text-2xl font-bold mb-4">Count: <span className="text-cyan-600">{count}</span></p>
            <button
                // Original code without prevention of going below 0
                onClick={() => setCount(count - 1)}
                className="bg-cyan-700 text-white p-2 rounded-lg"
            >
                Remove 1
            </button>
        </aside>
    )
}


export function WorkingCounter2() {
    const [count, setCount] = useState(10)

    return (
        <aside className="flex flex-col items-center mt-8">
            <p className="text-2xl font-bold mb-4">
                Count: <span className="text-purple-600">{count}</span></p>
            <button
                // Modified to prevent going below 0
                onClick={() => setCount(prev => (prev === 0 
                        ? 10
                        : prev - 1
                    )
                )}
                className="bg-purple-700 text-white p-2 rounded-lg"
            >
                Remove 1
            </button>
        </aside>
    )
}
