type BookInfo2Props = {
    title: string;
    author: string;
    year: string | number;
    genre: string;
}

// export default function BookInfo2({title, author, year, genre}: BookInfo2Props) {
export default function BookInfo2({user}: {user: BookInfo2Props}) {
    const { title = "Unspecified Title", author = "Guest", year = "Unspecified", genre = "Unspecified" } = user

    return (
        <section className="flex flex-col p-4 m-4 rounded-xl">
            <h1 className={
                title.trim().toLowerCase().includes("unspecified") || title.trim().toLowerCase() === "" || !(title)
                    ? "text-red-600 text-2xl font-bold"
                    : "text-indigo-600 text-2xl font-bold"
                }>
                    {title}
            </h1>
            <p>Author: <span className={
                author.trim().toLowerCase() === "guest" || author.trim().toLowerCase() === "" || !(author)
                    ? "text-red-600"
                    : "text-blue-600"
                }>
                    {author}
                </span>
            </p>
            <p>Year: <span className={
                year === "Unspecified" || !(year)
                    ? "text-red-600"
                    : "text-blue-600"
                }>
                    {year}
                </span>
            </p>
            <p>Genre: <span className={
                genre.trim().toLowerCase() === "unspecified" || genre.trim().toLowerCase() === "" || !(genre)
                    ? "text-red-600"
                    : "text-blue-600"
                }>
                    {genre}
                </span>
            </p>

            
        </section>
    )
}