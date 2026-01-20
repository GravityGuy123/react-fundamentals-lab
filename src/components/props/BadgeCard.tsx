type BadgeCardProps = {
    type: "success" | "warning" | "error";
    text: string;
}

export default function BadgeCard({type, text}: BadgeCardProps) {
    let bgColor;
    
    if (type.trim().toLowerCase() === "success") {
        bgColor = "bg-green-600"
    } else if (type.trim().toLowerCase() === "warning") {
        bgColor = "bg-yellow-600"
    } else {
        bgColor = "bg-pink-600"
    }

    return (
        <section className={`rounded-lg text-white ${bgColor} m-4 p-4`}>
            <div className="font-bold">{text}</div>
        </section>
    )
}