interface Props {
    name: string;
    price: number;
    inStock: "Available" | "Out of stock";
}

export default function Destructuring({name, price, inStock}: Props) {
    // // Array Destructuring
    const [productName, productPrice, productStatus] = [name || "Guest", price || 0, inStock || "Out of stock"]


    // Object Destructuring
    // const { productName, productPrice, productStatus } = {
    //     productName: name || "Guest",
    //     productPrice: price || 0,
    //     productStatus: inStock || "Out of stock"
    // };

    return (
        <section className="">
            <h2 className="font-bold">{productName}</h2>
            <p>Price: {productPrice}</p>
            <p>Availability Status: {productStatus}</p>
        </section>
    )
}