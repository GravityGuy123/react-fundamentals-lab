import { useState, useEffect } from "react";
import Greeting from "./Greeting";
import WelcomeCard from "./WelcomeCard";
import BadgeCard from "./BadgeCard";
import TaskCard from "./TaskCard";
import ProductCard, { ProductCard2 } from "./ProductCard";
import WelcomeMessage from "./WelcomeMessage";
import UserProfileCard, { UserProfileCard2 } from "./UserProfileCard";
import UserProfile from "./UserProfile";
import UserCard from "./UserCard";
import UserAddress from "./UserAddress";
import Greet from "./Greet";
import ButtonCard from "./ButtonCard";
import BookInfo2 from "./BookInfo2";
import ButtonCard2 from "./ButtonCard2";
import Greetings2 from "./Greetings2";
import UserCard2 from "./UserCard2";
import InputCard from "./InputCard";

export default function Hero() {
    const [time, setTime] = useState(new Date());
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer); // Cleanup
    }, []);

    const alice = {name: "Alice", email: "alice@gmail.com"};
    const gravity = {name: "GravityGuy", task: "Complete React Mastery"};
    const test = {task: "Dance"};
    const test2 = {name: "Clare"};

    const user1 = {name: "Luna"}
    const user2 = {name: "Moon", age: 13, email: "moon@gmail.com"};
    const user3 = {age: 9};

    // UserProfileCard2
    const user4 = {name: 'Stacie', age: 15, location: "America", bio: "Keep shining"}
    const user5 = {name: 'Melody', age: 19, location: "Asia", bio: "Wealth and growth"}

    // UserAddress
    const userData1 = {
        name: "Simone",
        address: {city: "Anambra State", country: "Nigeria"}
    }

    const book1 = {title: "Things fall apart", author: "Chinua Achebe", year: 2003, genre: "Native"}
    // const book2 = {title: "Home coming"}
    const book2 = {}

    // UserCard2
    const user6 = {name: "Gravity", age: 13, email: "gravity@gmail.com", isAdmin: false}
    const user7 = {name: "Boss", age: 21, email: "boss@gmail.com", isAdmin: true}

    return (
        <section className="flex- flex-wrap- py-8- pt-2 pb-8">
            {/* <div className="mb-4">
                <Greeting name="Gravity" age={25} />
                <Greeting name="Bob" />
            </div> */}

            {/* <div className="mb-4">
                <Greet />
                <Greet username="Dev" />
            </div> */}

            {/* <div className="mb-4">
                <WelcomeMessage name="Mike" />
            </div> */}

            {/* <div className="mb-4">
                <WelcomeCard title="Welcome" message="Thanks for joining us." />
                <WelcomeCard message="Thanks for joining us." />
            </div> */}

            {/* <div className="mb-4">
                <h2><UserProfile user={alice} /></h2>
            </div> */}

            {/* <div className="mb-4">
                <h2><TaskCard user={gravity} /></h2>
                <h2><TaskCard /></h2>
                <h2><TaskCard user={test} /></h2>
                <h2><TaskCard user={test2} /></h2>
            </div> */}

            {/* <div className="mb-4">
                <h2><UserCard user={user1} /></h2>
                <h2><UserCard user={user2} /></h2>
                <h2><UserCard user={user3} /></h2>
            </div> */}

            {/* <div className="mb-8">
                <ProductCard />
                <ProductCard
                    name="Noise Cancellation Airpod"
                    price={15000}
                    inStock="Available"
                 />

                <ProductCard name="MTN Mifi" price={20000} inStock="Available"  />
            </div> */}

            {/* Using Boolean */}
            {/* <div className="mb-4">
                <ProductCard2 name="Mouse" price={25} inStock={true} />
                <ProductCard2 name="Mouse" price={25} inStock={false} />
            </div> */}

            {/* <div className="mb-4">
                <BadgeCard type="success" text="Completed" />
                <BadgeCard type="warning" text="Pending" />
                <BadgeCard type="error" text="Failed" />
            </div> */}

            {/* Data passed directly on the component */}
            {/* <div className="mb-4">
                <UserProfileCard name="Devhunter" age={23} location="Nigeria" bio="Keep growing" />
            </div> */}

            {/* Data passed from an object */}
            {/* <div className="mb-4">
                <UserProfileCard2 userProfile={user4} />
                <UserProfileCard2 userProfile={user5} />
            </div> */}

            {/* <div className="mb-4">
                <UserAddress user={userData1} />
            </div> */}

            {/* <ButtonCard type="submit" text="Login" />
            <ButtonCard type="button" text="Signup" />
            <ButtonCard type="submit" text="Forgot Password" />
            <ButtonCard type="submit" text="Reset Password" /> */}

            {/* <div className="mb-">
                <BookInfo2 user={book1} />
                <BookInfo2 user={book2} />
            </div> */}

            {/* <div className="flex flex-wrap mb-4">
                <ButtonCard2 />
                
                <ButtonCard2
                    bgColor="bg-blue-600"
                    hoverBgColor="bg-blue-500"
                    textColor="text-indigo-200"
                    text="Red Button"
                    onClick={() => alert("Red button clicked")} />

                <ButtonCard2
                    bgColor="bg-red-600"
                    hoverBgColor="bg-red-500"
                    text="Delete"
                    onClick={() => alert("Item Deleted")}
                />

                <ButtonCard2
                    bgColor="bg-fuchsia-600"
                    hoverBgColor="bg-fuchsia-500"
                    text="Login"
                    onClick={() => alert("User logged in")}
                />
            </div> */}

            {/* <div className="mb-4">
                <Greetings2 />
                <Greetings2 name="Maddy" timeOfDay="morning" />
                <Greetings2 name="Maddy" timeOfDay="afternoon" />
                <Greetings2 name="Maddy" timeOfDay="evening" />
                <Greetings2 name="Maddy" timeOfDay="night" />
            </div> */}

            {/* <div className="mb-4">
                <UserCard2 userDetails={user6} />
                <UserCard2 userDetails={user7} />
            </div> */}

            <div className="flex flex-col items-center m-8 p-5">
                <h2 className="mb-6 text-2xl font-bold bg-amber-400 py-2.5 px-5 rounded-xl">Login Form</h2>

                {/* FORM WRAPPER */}
                <div className="w-full max-w-sm flex flex-col gap-4">
                    <InputCard
                        label="Email"
                        // value="email@example.com"
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        required={true}
                        placeholder="Enter your email"
                    />

                    <InputCard
                        label="Password"
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        required={true}
                        placeholder="Enter your password"
                    />
                    <ButtonCard2
                        bgColor="bg-amber-400"
                        hoverBgColor="bg-amber-300"
                        onClick={() => alert("Login successful")}
                        type="submit"
                        text="Login"
                    />
                </div>
            </div>
        </section>
    )
}