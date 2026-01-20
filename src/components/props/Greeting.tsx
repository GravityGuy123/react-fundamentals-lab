interface GreetingProps {
    name: string;
    age?: number;
}

export default function Greeting({ name, age }: GreetingProps) {

    return (
        <section>
            <h1>Hello, {name}!</h1>
            {age && <p>You are {age} years old.</p>}
        </section>
    )
}