import { Link } from "react-router-dom";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow border border-slate-200 transition duration-200 hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <p className="text-xs text-slate-500">{product.category.name}</p>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label="ถูกใจ"
          aria-pressed={isFavorite}
          className="text-2xl leading-none text-rose-500 cursor-pointer"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <h3 className="font-semibold text-slate-800 mt-1">
        <Link to={`/products/${product.id}`} className="hover:text-sky-600">
          {product.name}
        </Link>
      </h3>
      <p className="text-lg font-bold text-slate-900 mt-2">฿{product.price.toLocaleString()}</p>
      {product.stock > 0 ? (
        <span className="inline-block mt-3 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
          พร้อมขาย
        </span>
      ) : (
        <span className="inline-block mt-3 px-2 py-1 text-xs rounded-full bg-red-100 text-red-700">
          สินค้าหมด
        </span>
      )}
    </div>
  );
}

export default ProductCard;