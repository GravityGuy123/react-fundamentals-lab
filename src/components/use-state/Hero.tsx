import LikeButton from "./LikeButton";
import LikeButton2 from "./LikeButton2";
import LikeButton3 from "./LikeButton3";
import WorkingCounter, { WorkingCounter2 } from "./WorkingCounter";
import Counter from "./Counter";
import Counter2 from "./Counter2";
import BackCounter from "./BackCounter";
import MainCounter from "./MainCounter";
import MainCounter2 from "./MainCounter2";
import MainCounter3 from "./MainCounter3";
import NameForm from "./NameForm";
import MultiInputForm from "./MultiInputForm";
import FormWithObject from "./FormWithObject";
import CharacterCounter from "./CharacterCounter";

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

            {/* <div className="flex flex-col items-center mb-4">
                <WorkingCounter />
            </div> */}

            {/* <div className="flex flex-col items-center mb-4">
                <WorkingCounter2 />
            </div> */}

            {/* <div className="flex flex-col items-center mb-4">
                <Counter />
            </div> */}

            {/* <div className="flex flex-col items-center mb-4">
                <Counter2 />
            </div> */}

            {/* <div className="flex flex-col items-center mt-4">
                <BackCounter />
            </div> */}

            {/* <div className="flex flex-col items-center mt-4">
                <MainCounter />
            </div> */}

            {/* <div className="flex flex-col items-center mt-4">
                <MainCounter2 />
            </div> */}

            <div className="flex flex-col items-center mt-4">
                <MainCounter3 />
            </div>

            {/* <div className="flex flex-col items-center mt-4">
                <NameForm />
            </div> */}

            {/* <div className="flex flex-col items-center mt-4">
                <MultiInputForm />
            </div> */}

            {/* <div className="flex flex-col items-center mt-4">
                <FormWithObject />
            </div> */}

            <div className="flex flex-col items-center mt-4">
                <CharacterCounter />
            </div>
        </section>
    )
}