import { useEffect, useState } from "react";
import axios from "axios";
import StatCard from "../components/StatCard";
import ProductCard from "../components/ProductCard";
import { API_URL } from "../api";
import type { Product } from "../types/product";

const LOW_STOCK_LIMIT = 5;

function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState(() => sessionStorage.getItem("search") ?? "");
  const [category, setCategory] = useState(() => sessionStorage.getItem("category") ?? "");
  const [favorites, setFavorites] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem("favorites") ?? "[]"),
  );

  useEffect(() => {
    axios
      .get<Product[]>(`${API_URL}/products`)
      .then((res) => setProducts(res.data))
      .catch(() => setError("โหลดสินค้าไม่สำเร็จ กรุณาตรวจว่า backend รันอยู่"))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    sessionStorage.setItem("search", search);
    sessionStorage.setItem("category", category);
  }, [search, category]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  if (isLoading) return <p className="text-slate-600">กำลังโหลดข้อมูล…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  const totalProducts = products.length;
  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock < LOW_STOCK_LIMIT,
  ).length;
  const categoryNames = [...new Set(products.map((p) => p.category.name))];
  const visibleProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || p.category.name === category),
  );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="จำนวนสินค้าทั้งหมด" value={totalProducts} color="bg-sky-600" />
        <StatCard title="สินค้าใกล้หมด" value={lowStockCount} color="bg-amber-500" />
        <StatCard title="หมวดหมู่ทั้งหมด" value={categoryNames.length} color="bg-emerald-600" />
      </div>

      <h2 className="text-xl font-bold text-slate-800 mt-10 mb-4">สินค้าทั้งหมด</h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อสินค้า"
          className="flex-1 rounded border border-slate-300 bg-white px-3 py-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded border border-slate-300 bg-white px-3 py-2"
        >
          <option value="">ทุกหมวดหมู่</option>
          {categoryNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {visibleProducts.length === 0 && <p className="text-slate-600">ไม่พบสินค้าที่ค้นหา</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </>
  );
}

export default HomePage;