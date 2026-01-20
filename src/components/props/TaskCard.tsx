type TaskCardProps = {
    name?: string;
    task?: string;
}

export default function TaskCard({user}: {user?: TaskCardProps}) {
    const name = user?.name || "Guest"
    const task = user?.task || "Study"
    
    return (
        <div className="border-2 border-fuchsia-600 p-2.5 mb-4">
            <h2>Hello {name}, your task is to <span className="text-fuchsia-600">{task}</span>.</h2>
        </div>
    )
}