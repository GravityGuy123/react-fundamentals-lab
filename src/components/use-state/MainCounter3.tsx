import { useState } from "react"

export default function MainCounter3() {
    const [count, setCount] = useState(100);

    // Use the updater function (prev) when:
    // You update multiple times in a row
    // The new value depends on the old value
    // You want to be safe and avoid bugs

    function addFive() {
        setCount(prev => prev + 5)
    }

    function removeFive() {
        setCount(prev => prev - 1)
        setCount(prev => prev - 1)
        setCount(prev => prev - 1)
        setCount(prev => prev - 1)
        setCount(prev => prev - 1)
    }

    function reset() {
        setCount(0)
    }

    return(
        <aside className="flex flex-col mt-5 text-center">

            {/* Nested Ternary Operators */}
            <h1 className="text-3xl uppercase">
                {count === 0
                    ? "Simple Counter"
                    : count < 0
                        ? "Negative Count!"
                        : count >= 100
                            ? "Big Number!"
                            : "Now Counting..."
                }
            </h1>
            <p
                className={
                    count === 0
                    ? "text-red-600 text-5xl font-bold mt-4"
                    : count < 0
                        ? "text-yellow-500 text-5xl font-bold mt-4"
                        : count >= 100
                            ? "text-green-600 text-5xl font-bold mt-4"
                            : "text-indigo-600 text-5xl font-bold mt-4"
                }
            >
                {count}
            </p>
            <div className="">
                <button
                    type="button"
                    onClick={removeFive}
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    Remove 5
                </button>

                <button
                    type="button"
                    onClick={reset}
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    Reset
                </button>

                <button
                    type="button"
                    onClick={addFive} 
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    Add 5
                </button>
            </div>
        </aside>
    )
}