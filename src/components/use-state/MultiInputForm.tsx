import { useState } from "react"

export default function MultiInputForm() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");

    return(
        <section className="flex flex-col">
            <div className="flex flex-col- gap-2 flex-wrap items-center justify-center">
                <input
                    type="text"
                    placeholder="First Name"
                    onChange={(event) => setFirstName(event.target.value)}
                    className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                />

                <input
                    type="text"
                    placeholder="Last Name"
                    onChange={(event) => setLastName(event.target.value)}
                    className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                />

                <input
                    type="number"
                    placeholder="Age"
                    onChange={(event) => setAge(event.target.value)}
                    className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                />

                <input
                    type="text"
                    placeholder="Email"
                    onChange={(event) => setEmail(event.target.value)}
                    className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                />
            </div>

            <div className="flex flex-wrap px-10 justify-center-">
                <p className="mt-4">
                    Hello, {" "}

                    <span className={firstName === ""
                        ? "text-red-600"
                        : "text-fuchsia-600"
                    }>
                        {firstName === ""
                            ? "First Name"
                            : firstName
                        } 
                    
                        {" "}
                    </span>
                    
                    <span className={lastName === ""
                        ? "text-red-600"
                        : "text-fuchsia-600"
                    }>
                        {lastName === ""
                            ? "Last Name"
                            : lastName
                        }
                    </span> ! You are {" "}

                    <span className={age === ""
                            ? "text-red-600"
                            : "text-fuchsia-600"
                        }>
                            {age === ""
                                ? "Age"
                                : age
                            }
                    </span> years old and your email is {" "}
                    
                    <span className={email === ""
                            ? "text-red-600"
                            : "text-fuchsia-600"
                        }>
                            {email === ""
                                ? "Email"
                                : email
                            }
                    </span>.
                </p>
            </div>
        </section>
    )
}