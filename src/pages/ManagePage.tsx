import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api";
import type { CategorySummary } from "../types/product";

const emptyForm = { name: "", price: "", stock: "", categoryId: "" };
const inputStyle = "mt-1 w-full rounded border border-slate-300 px-3 py-2";

function ManagePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<typeof emptyForm>(() =>{
    const saved = sessionStorage.getItem("product-form");
    return saved ? JSON.parse(saved) : emptyForm
  });
  const [categories, setCategories] = useState<CategorySummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    sessionStorage.setItem("product-form" , JSON.stringify(form));
  }, [form]); 

  useEffect(() => {
    axios
      .get<CategorySummary[]>(`${API_URL}/categories/summary`)
      .then((res) => setCategories(res.data))
      .catch(() => setError("โหลดหมวดหมู่ไม่สำเร็จ"));
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post(`${API_URL}/products`, {
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        categoryId: Number(form.categoryId),
      });
      sessionStorage.removeItem("product-form");
      navigate("/");
    } catch {
      setError("บันทึกไม่สำเร็จ กรุณาตรวจข้อมูลที่กรอก");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md bg-white rounded-xl p-6 shadow space-y-4">
      <h2 className="text-xl font-bold text-slate-800">เพิ่มสินค้าใหม่</h2>

      <label className="block text-sm text-slate-600">
        ชื่อสินค้า
        <input name="name" value={form.name} onChange={handleChange} required className={inputStyle} />
      </label>

      <label className="block text-sm text-slate-600">
        ราคา (บาท)
        <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required className={inputStyle} />
      </label>

      <label className="block text-sm text-slate-600">
        จำนวนในคลัง
        <input name="stock" type="number" min="1" step="1" value={form.stock} onChange={handleChange} required className={inputStyle} />
      </label>

      <label className="block text-sm text-slate-600">
        หมวดหมู่
        <select name="categoryId" value={form.categoryId} onChange={handleChange} required className={inputStyle}>
          <option value="">-- เลือกหมวดหมู่ --</option>
          {categories.map((c) => (
            <option key={c.categoryId} value={c.categoryId}>
              {c.categoryName}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="text-red-600">{error}</p>}

      <button type="submit" className="rounded bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">
        บันทึก
      </button>
    </form>
  );
}

export default ManagePage;