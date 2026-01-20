interface UserCardProps {
    name?: string;
    age?: number;
    email?: string;
}

export default function UserCard({user}: {user: UserCardProps}) {
    const {name="Guest", age = "unspecified", email="email@example.com"} = user
    
    return (
        <div className="border border-gray-500 m-2.5 rounded-lg p-2.5">
            <h3>{name}</h3>
            <p>Age: {age}</p>
            {/* {age && <p>You are {age} years old.</p>} */}
            <p>Email: {email}</p>
        </div>
    )
}