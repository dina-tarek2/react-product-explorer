import { Link } from "react-router-dom";
import Rating from "../utils/Rating";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden p-5 flex flex-col gap-2 hover:scale-105 transition-transform duration-300">
      
      <Link to={`/products/${product.id}`}>
    
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-52 object-contain pb-2"
      />

      <div className="flex items-start gap-6 justify-between pb-4">
        <h3 className="font-bold text-lg truncate">{product.title}</h3>

        <span className="rounded-full text-xs py-1 px-2 bg-yellow-200 whitespace-nowrap">
          <p>{product.category}</p>
        </span>
      </div>

      <Rating rate={product.rating.rate} />
      <p className="line-clamp-2 text-gray-400">{product.description}</p>
      <p className="font-bold">${product.price.toFixed(2)}</p>
      </Link>
    </div>
  );
}
