type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
}

interface ProductListProps {
    products: Product[]
}

export default function ProductList({ products }: ProductListProps) {
    return (
        <ul className="product-list">
            {products.map((p) => (
                <li key={p.id} className="product-container">
                    <img src={p.imageUrl} height="400" />
                    <h2 className="product-name">{p.name}</h2>
                    <p className="product-price">{p.price}</p>
                    <button className="purchase-button">Purchase</button>
                </li>
            ))}
        </ul>
    );
}