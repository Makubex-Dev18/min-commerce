import { products } from "../models/productos"
import { ProductCard } from "./ProductCard"

export function ProductList(){
    return(
        <div className="flex flex-wrap gap-4 p-6">
            {products.map(product => <ProductCard {...product} key={product.id} /> )}

        </div>
    )
}