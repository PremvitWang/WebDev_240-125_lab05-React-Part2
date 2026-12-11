
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-slate-900 text-white">
            <div className="max-w-6xl mx-auto px-4 py-3 flex  flex-col sm:flex-row items-center justify-between gap-2">
                <span className = "text-xl font-bold text-white">PremTech Shop</span>
                <ul className = "flex gap-6 text-sm whitespace-nowrap">
                    <li><Link to = '/' className = "hover:text-sky-400">หน้าแรก</Link></li>
                    <li><Link to = '/products/1' className = "hover:text-sky-400">สินค้า</Link></li>
                    <li><Link to = '/manage' className = "hover:text-sky-400">ติดต่อเรา</Link></li>
                </ul>
            </div>
        </nav>   
    );
}

export default Navbar;