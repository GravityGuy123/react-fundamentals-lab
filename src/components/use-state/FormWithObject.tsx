import { useState } from "react"

export default function FormWithObject() {
    // You can also group related data
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        age: ""
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    };

    // const [firstName, setFirstName] = useState("");
    // const [lastName, setLastName] = useState("");
    // const [age, setAge] = useState("");
    
    // function handleFirstName(event: React.ChangeEvent<HTMLInputElement>) {
    //     setFirstName(event.target.value)
    // }


    return (
        <section className="flex flex-col">
            <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                    />

                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                    />
                </div>
                
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    className="text-fuchsia-600 border border-fuchsia-600 placeholder:text-fuchsia-600 focus:border-none focus:outline focus:outline-fuchsia-600 p-2"
                />
            </div>

            <p className="mt-4">
                Hello, {formData.firstName} {formData.lastName}!
                You are {formData.age} years old
            </p>
        </section>
    )
};