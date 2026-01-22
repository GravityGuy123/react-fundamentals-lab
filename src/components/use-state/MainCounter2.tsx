import { useState } from "react"

export default function MainCounter2() {
    const [count, setCount] = useState(10);

    function increment() {
        setCount(count + 5)
    }

    function decrement() {
        setCount(count - 5)
    }

    function jumpToTen() {
        setCount(10)
    }

    function jumpToHundred() {
        setCount(100)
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
                    onClick={decrement}
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    - Decrease
                </button>

                <button
                    type="button"
                    onClick={jumpToTen} 
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    Jump - 10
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
                    onClick={increment} 
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    + Increase
                </button>

                <button
                    type="button"
                    onClick={jumpToHundred} 
                    className="text-indigo-600 m-1.5- py-3.5 px-3 cursor-pointer"
                >
                    Jump - 100
                </button>
            </div>
        </aside>
    )
}