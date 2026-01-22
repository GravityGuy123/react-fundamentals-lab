import { useState } from "react"

export default function Counter2() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 5)
    }

    return (
        <div className="flex flex-col gap-4 mt-4">
            <h1 className="text-2xl font-bold">Count: <span className={
                count > 0
                    ? "text-indigo-600"
                    : "text-red-500"
                }>
                    {count}
                </span>
            </h1>

            <button
                type="button"
                onClick={handleClick}
                className="py-2 px-4 bg-indigo-600 text-white"
            >
                Add 5
            </button>
        </div>
    )
}