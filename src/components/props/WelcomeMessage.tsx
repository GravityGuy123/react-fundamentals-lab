interface WelcomeMessageProps {
    name: string;

}

export default function WelcomeMessage({name}: WelcomeMessageProps) {

    return (
        <div className="flex flex-col">
            <h1>Hello {name}, thank you for visiting us today</h1>
        </div>
    )
}