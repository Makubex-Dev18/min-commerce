import type {Product} from "../types";
import { ProductTag } from "./ProductTag";


export function ProductCard(product: Product){
    return <div className="p-6 border border-slate-400 rounded-lg" >
        <h2>{product.name}</h2>
        <img src={product.imageUrl} alt={product.name}/>
        <ProductTag onSale={product.onSale} />


        {product.salesPrice ?(
            <p className="text-green-600 font-extrabold text-lg">{product.salesPrice} </p>
        ):(
            <p className="text-blue-600 font-extrabold text-lg">{product.price} </p>
        )
        }

    </div>
}