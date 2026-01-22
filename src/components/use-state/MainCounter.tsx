import { useState } from "react"

export default function MainCounter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1)
    }

    function decrement() {
        setCount(count - 1)
    }

    function reset() {
        setCount(0)
    }

    return(
        <aside className="flex flex-col mt-5 text-center">
            <h1 className="text-3xl uppercase">
                {count === 0 ? "Simple Counter" : "Now Counting ..."}
            </h1>
            <p className={count === 0 
                ? "text-red-600 text-5xl font-bold mt-4"
                : "text-indigo-600 text-5xl font-bold mt-4"
            }>{count}</p>
            <div className="">
                <button
                    type="button"
                    onClick={decrement}
                    className="text-indigo-600 m-1.5 py-2.5 px-5 cursor-pointer"
                >
                    - Decrease
                </button>

                <button
                    type="button"
                    onClick={reset}
                    className="text-indigo-600 m-1.5 py-2.5 px-5 cursor-pointer"
                >
                    Reset
                </button>

                <button
                    type="button"
                    onClick={increment} 
                    className="text-indigo-600 m-1.5 py-2.5 px-5 cursor-pointer"
                >
                    + Increase
                </button>
            </div>
        </aside>
    )
}