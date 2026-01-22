import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col gap-4 mt-4">
            <h1 className="text-2xl font-bold">Count: <span className={
                count > 0
                    ? "text-green-500"
                    : "text-red-500"
                }>
                    {count}
                </span>
            </h1>

            <button
                type="button"
                onClick={() => setCount(count + 10)}
                className="py-2 px-4 bg-green-500 text-white"
            >
                Add
            </button>
        </div>
    )
}