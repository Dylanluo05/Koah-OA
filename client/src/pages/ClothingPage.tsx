import { useState, useEffect } from "react";
import ProductList from "../components/ProductList";

type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
}

function ClothingPage() {
    const [clothingList, setClothingList] = useState<Product[]>([]);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('/api/product/clothing')
            .then((res) => {
                if (!res.ok) {
                    setError('Failed to fetch clothing list');
                    return;
                }
                return res.json();
            })
            .then((data: Product[]) => setClothingList(data))
            .catch((error) => setError(error));
    }, []);

    return (
        <main>
            <h1>Clothing Products</h1>
            {error && <p>{error}</p>}
            <ProductList products={clothingList} />
        </main>
    );
}