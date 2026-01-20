type WelcomeCardProps = {
    title?: string;
    message: string;
}

export default function WelcomeCard({title, message}: WelcomeCardProps) {
    // Providing a default value using logical OR
    const cardTitle = title || "Default Title";

    // const cardTitle = !title || title === '' ? "Default Title" : title;

    
    // let cardTitle;

    // if (!title || title === '') {
    //     cardTitle = "Default Title";
    // } else {
    //     cardTitle = title;
    // }
        
    return (
        <div className="text-white- border border-violet-600 p-5 rounded-lg mb-4">
            <h2>{cardTitle}</h2>
            <p>{message}</p>
        </div>
    )
}