import Contact from './pages/Contact'
import AdminProduits from './pages/AdminProduits'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Shop from './pages/Shop'

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/produits" element={<AdminProduits />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/produit/:id" element={<ProductDetail />} />
        <Route path="/" element={<Home />} />
        <Route path="/boutique" element={<Shop />} />
      </Routes>
    </div>
  )
}

export default App