import { useState } from "react"

export default function NameForm() {
    const [name, setName] = useState("");

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        setName(event.target.value)
    }

    function reset() {
        setName("")
    }

    return (
        <div className="mt-5">
            <h2 className="text-3xl mb-4">{`What's your name`}</h2>
            <input
                aria-label="name"
                type="text"
                value={name}
                onChange={handleChange}
                placeholder={!name ? "Name" : name}
                className="text-purple-600 border border-purple-600 rounded-lg mb-4 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-purple-300 placeholder:text-purple-600"
            />

            <p>Hello, <span className="font-bold">{name}</span> !</p>
            <button 
                type="button"
                onClick={reset}
                className="text-red-600 mt-4 cursor-pointer"
            >Reset</button>
            
        </div>
    )
}