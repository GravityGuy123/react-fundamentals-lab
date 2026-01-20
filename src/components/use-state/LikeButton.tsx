import { useState } from "react"
import ButtonCard2 from "../props/ButtonCard2"
import ButtonCard3 from "../props/ButtonCard3"

export default function LikeButton() {
    const [likes, setlikes] = useState(0)
    const [likes2, setlikes2] = useState(0)
    const [likes3, setlikes3] = useState(0)

    return (
        <main className="min-h-screen- flex items-center justify-center p-4">
            <div className="w-full max-w-sm flex flex-col- flex-wrap gap-4">
                <ButtonCard2
                    bgColor="bg-red-600"
                    hoverBgColor="bg-red-500"
                    onClick={() => setlikes3(likes3 + 1)}
                    type="button"
                    text={`❤️ ${likes3}`}
                >
                    
                </ButtonCard2>



                <ButtonCard3
                    bgColor="bg-blue-600"
                    hoverBgColor="bg-blue-500"
                    onClick={() => setlikes(likes + 1)}
                    type="button"
                >
                    ❤️ {likes}
                </ButtonCard3>



                <button
                    className="bg-green-600 hover:bg-green-500 w-full py-2.5 text-xl rounded-xl cursor-pointer hover:opacity-90 transition-opacity duration-300"
                    onClick={() => setlikes2(likes2 + 1)}
                    type="button"
                >
                    ❤️ {likes2}
                </button>
            </div>
        </main>
    )
}