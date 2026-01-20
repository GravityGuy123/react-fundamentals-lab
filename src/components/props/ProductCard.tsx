type ProductCardProps = {
    name?: string;
    price?: number;
    inStock?: "Available" | "Out of stock";
}

export default function ProductCard({name = "None", price = 0, inStock = "Out of stock"}: ProductCardProps) {
    
    return (
        <div className="border border-indigo-600 p-2.5 rounded-lg m-4">
            {/* <h2 className="font-bold">{name}</h2> */}
            <h2 className={
                name === "None"
                    ? "text-fuchsia-600"
                    : "text-indigo-600"
                }>
                    {name}
            </h2>
            <p>Price: {price}</p>
            <p>Availability Status: {" "}
                {/* <span className={inStock === "Available" ? "text-green-600" : "text-red-600"}>{inStock}</span> */}

                <span
                    className={`hover:underline ${
                        inStock === "Available" ? "text-green-600" : "text-red-600"
                    }`}>
                    {inStock}
                </span>
            </p>
        </div>
    )
}




type ProductCardProps2 = {
    name?: string;
    price?: number;
    inStock?: boolean
}

export function ProductCard2({name = "None", price = 0, inStock}: ProductCardProps2) {
    
    return (
        <div className="border border-indigo-600 p-2.5 rounded-lg m-4">
            <h2 className={
                name === "None"
                    ? "text-fuchsia-600"
                    : "text-indigo-600"
                }>
                    {name}
            </h2>
            <p>Price: {price}</p>
            <p>Availability Status: {" "}
                {/* Using Boolean */}
                <span className={
                    inStock
                        ? "text-green-600"
                        : "text-red-600"
                    }>
                        {inStock ? "Available" : "Out of stock"}
                </span>
            </p>
        </div>
    )
}