interface GreetProps {
    username?: string
}

export default function Greet({username}: GreetProps) {
    const name = username || "Guest";
    // const bgColor =
    //     name.trim().toLowerCase() === "guest"
    //         ? "bg-red-600"
    //         : "bg-fuchsia-600";
    
    let bgColor;

    if (name.trim().toLowerCase() === "guest") {
        bgColor = "bg-yellow-600";
    } else {
        bgColor = "bg-fuchsia-600";
    }
    
    return (
        <section className={`flex flex-col ${bgColor} bg-fuchsia-600- text-white m-4 p-4`}>
            <h1>Hello {name}, thank you for visiting.</h1>
        </section>
    )
}