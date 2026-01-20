import LikeButton from "./LikeButton";
import LikeButton2 from "./LikeButton2";
import LikeButton3 from "./LikeButton3";
import WorkingCounter, { WorkingCounter2 } from "./WorkingCounter";

export default function UseStateHero() {

    return (
        <section>
            {/* <div className="mb-4">
                <LikeButton />
            </div> */}

            {/* <div className="mb-4">
                <LikeButton2 />
            </div> */}

            <div className="mb-4">
                <LikeButton3 />
            </div>

            <div className="flex flex-col items-center mb-4">
                <WorkingCounter />
            </div>

            <div className="flex flex-col items-center mb-4">
                <WorkingCounter2 />
            </div>
        </section>
    )
}