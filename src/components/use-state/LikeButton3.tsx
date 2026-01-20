import { useState } from "react"

export default function LikeButton3() {
    const [addLikes, setAddLikes] = useState(0)

    return (
        <section className="flex flex-col items-center gap-4">
            <button
                onClick={() => setAddLikes(addLikes + 1)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl text-xl transition-colors duration-300"
                >
                Like
            </button>
            <p className="text-center">❤️ {addLikes}</p>
        </section>
    )
}