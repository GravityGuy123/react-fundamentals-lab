interface UserProfileCardProps {
    name: string;
    age: number;
    location: string;
    bio: string;
}


export default function UserProfileCard({name, age, location, bio}: UserProfileCardProps) {
    let bgColor;
    
    const africa = ["nigeria", "ghana", "cameroon", "south africa"];
    const west = ["america", "france", "canada", "australia"];

    if (africa.includes(location.trim().toLowerCase())) {
        bgColor = "bg-purple-600"
    } else if (west.includes(location.trim().toLowerCase())) {
        bgColor = "bg-blue-600"
    } else {
        bgColor = "bg-orange-600"
    }

    return (
        <section className={`flex flex-col m-4 p-2.5 rounded-lg text-white ${bgColor}`}>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Location: {location}</p>
            <p>Bio: {bio}</p>
            <p className="text-right">card1</p>
        </section>
    )
}





export function UserProfileCard2({userProfile}: {userProfile: UserProfileCardProps}) {
    const {name, age, location, bio} = userProfile
    let bgColor;

    const africa = ["nigeria", "ghana", "cameroon", "south africa"];
    const west = ["america", "france", "canada", "australia"];

    const country = location.trim().toLowerCase();

    if (africa.includes(country)) {
        bgColor = "bg-purple-600"
    } else if (west.includes(country)) {
        bgColor = "bg-blue-600"
    } else {
        bgColor = "bg-orange-600"
    }
    
    return (
        <section className={`m-4 p-2.5 flex flex-col text-white rounded-2xl ${bgColor}`}>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Location: {location}</p>
            <div className="flex justify-between">
                <p>Bio: {bio}</p>
                <p className="text-right">card2</p>
            </div>
        </section>
    )
}