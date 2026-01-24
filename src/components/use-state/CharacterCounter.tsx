import { useState } from "react"

export default function CharacterCounter() {
    const [text, setText] = useState("")

    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setText(e.target.value)
    }

    function reset() {
        setText("")
    }

    return (
        <section className="flex flex-col w-full px-10">
            <textarea
                value={text}
                rows={5}
                cols={8}
                placeholder="Start typing..."
                onChange={handleChange}
                className="border border-indigo-600 focus:border-none focus:outline-2 focus:outline-indigo-600 rounded-xl p-2"
            ></textarea>

            <div className="flex flex-wrap w-full justify-between">
                <p className="mt-4 text-indigo-600">
                    Text Count: {" "}

                    <span className={text === ""
                        ? "mt-4 text-red-600 font-bold"
                        : text.length >= 100
                            ? "mt-4 text-green-600 font-bold"
                            : "mt-4 text-indigo-600 font-bold"
                    }>
                        {text === ""
                            ? 0
                            : text.length
                        }
                    </span>
                </p>
                    
                <button
                    onClick={reset}
                    className="text-red-600 hover:underline cursor-pointer mt-4"
                >
                    Reset
                </button>
            </div>
        </section>
    )
}