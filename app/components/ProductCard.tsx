import Link from "next/link";
import { Product } from "../data/products";
import { link, linkSync } from "fs";

type Props = {
    product: Product;

};


export default function ProductCard({product}: Props){
    return (
        <link href={`/Products/${product.id}`} >
            <div>
                <h2>{product.id}</h2>
                <h2>{product.name}</h2>
                <h3>{product.price}</h3>

            </div>
        </link>
    );
}
