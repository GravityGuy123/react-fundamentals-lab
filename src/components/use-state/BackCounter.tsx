import { useState } from "react"


export default function BackCounter() {
    const [removeCount, setRemoveCount] = useState(50);

    function handleRemove() {
        setRemoveCount(removeCount - 5)
    }

    
    return (
        <div className="flex flex-col mt-5">
            <h1 className="text-2xl mb-4">Count: <span className="text-cyan-400">{removeCount}</span></h1>
            <button
                onClick={handleRemove}
                className="bg-cyan-400 py-2 px-4 rounded-lg"
            >
                Remove 5
            </button>
        </div>
    )
}