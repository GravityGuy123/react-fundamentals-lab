interface UserAddressProps {
    name: string;
    address: {
        city?: string;
        country?: string;
    };
};

// Nested Destructuring
export default function UserAddress({user}: {user: UserAddressProps}) {
    const { name, address } = user;

    // Always guard optional nested objects
    const { city, country } = address || {};

    
    return (
        <div className="bg-purple-700 rounded-xl text-white m-4 p-2.5">
            <h1>{name}</h1>
            <p>{city}, {country}.</p>
        </div>
    )
}