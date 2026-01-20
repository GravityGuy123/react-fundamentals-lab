type BookInfoProps = {
    title?: string;
    author?: string;
    year?: string | number;
    genre?: string;
}

export default function BookInfo({title, author, year, genre}: BookInfoProps) {

    return (
        <section className="border border-fuchsia-600">
            <h2 className="text-lime-500">{title}</h2>
            <p>Author: {author || "Unspecified"}</p>
            <p>Year: {year || "Unspecified"}</p>
            <p>Genre: {genre || "Unspecified"}</p>
        </section>
    )
}