import {Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api";
import type { Product } from "../types/product";


function ProductDetailPage() {
    const {id} =useParams();
    const [product , setProduct] = useState<Product | null>(null);
    const [isLoading , setIsloading] = useState(true);
    const [error , setError] = useState<string | null>(null); 
    
    useEffect(()=> {
        axios 
            .get<Product>(`${API_URL}/products/${id}`)
            .then((res) => setProduct(res.data))
            .catch(() => setError(`ไม่พบสินค้ารหัส ${id} หรือเชื่อมต่อ backend ไม้่ได้`))
            .finally(() => setIsloading(false));
        },[id]);

    if (isLoading) return <p className = 'text-slate-600'>กำลังโหลดข้อมูล</p>;
    if (error || !product) return <p className = 'text-red-600'>{error}</p>;


    return (
        <div className = "bg-white rounded-xl p-6 shadow">
            <p className = "text-sm text-slate-500">{product.category.name}</p>
            <h2 className = "text-2xl font-bold text-slate-800 mt-1">{product.name}</h2>
            <p className = "text-xl font-bold text-slate-800 mt-3" >฿{product.price.toLocaleString()}</p>
            <p className = "text-slate-600 mt-2">คงเหลือ {product.stock} ชิ้น</p>
            <Link to="/" className = "inline-block mt-4 text-sky-600 hover:underline">
                กดตรงนี้เพื่อกลับหน้าแรก          
            </Link>
        </div>
    );
}

export default ProductDetailPage;