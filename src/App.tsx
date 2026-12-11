import Navbar from "./components/Navbar";
import { Route , Routes} from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ManagePage from "./pages/ManagePage";

function App(){
  return(
    <div className = "min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path = '/' element = {<HomePage />} />
          <Route path = '/products/:id' element={<ProductDetailPage/>} />
          <Route path = '/manage' element={<ManagePage/>}/>
        </Routes>
      </main>
    </div>
  )
}
export default App;