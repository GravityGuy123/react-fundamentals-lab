import { useState } from "react"
import ButtonCard2 from "../props/ButtonCard2"
import ButtonCard3 from "../props/ButtonCard3"

export default function LikeButton2() {
    const [likes, setLikes] = useState(0);

    function handleLike() {
        setLikes((prev) => prev + 1);
    }

    function handleUnlike() {
        setLikes((prev) => Math.max(0, prev - 1));
    }


    return (
        <main className="w-full flex items-center justify-center p-4">
            <div className="w-full flex flex-wrap gap-4 items-center justify-center">
                {/* <p className="text-center font-semibold">
                    {isLiked ? "You like this" : "You haven't liked this yet"}

                </p> */}
                
                <div className="flex flex-wrap gap-4">
                    <button
                        type="button"
                        onClick={handleLike}
                        className={`
                            flex-1 min-w-[140px]- px-4- py-2.5- py-2 px-3 text-xl rounded-xl transition-all duration-300 bg-indigo-600 text-white hover:bg-indigo-500
                        `}
                        >
                        👍 Like
                    </button>

                    <button
                        type="button"
                        onClick={handleUnlike}
                        className={`
                            flex-1 min-w-[140px]- px-4- py-2.5- py-2 px-3 text-xl rounded-xl transition-all duration-300 bg-red-600 text-white hover:bg-red-500
                        `}
                        >
                        👎 Unlike
                    </button>
                </div>

                <p className="text-center text-lg font-bold">
                    ❤️ {likes}
                </p>
            </div>

            <div className="w-full max-w-sm flex flex-col- flex-wrap gap-4">
            </div>
        </main>
    )
}