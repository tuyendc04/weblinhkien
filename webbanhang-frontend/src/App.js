import "./App.css";
import bgImage from "./assets/nen.jpg";
import Header from "./components/header";
import Footer from "./components/footer";
import ChatBox from "./components/ChatBox";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CategoryPage from "./pages/CategoryPage";
import Order from "./pages/Order";
import MyOrders from "./pages/MyOrders";
import Payment from "./pages/Payment";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SearchPage from "./pages/SearchPage";

import Dashboard from "./admin/Dashboard";
import AdminLayout from "./admin/AdminLayout";
import ProductAdmin from "./admin/ProductAdmin";
import CategoryAdmin from "./admin/CategoryAdmin";
import OrderAdmin from "./admin/OrderAdmin";
import UserAdmin from "./admin/UserAdmin";
import OrderDetailAdmin from "./admin/OrderDetailAdmin";


// component xử lý layout
function Layout() {
  const location = useLocation();

  // kiểm tra có phải trang admin không
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="container" style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}>

      {/* Ẩn Header nếu là admin */}
      {!isAdmin && <Header />}
      {!isAdmin && <ChatBox />}
      <div className="main-content">

        <Routes>
          {/* ADMIN */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductAdmin />} />
            <Route path="categories" element={<CategoryAdmin />} />
            <Route path="orders" element={<OrderAdmin />} />
            <Route path="orders/:id" element={<OrderDetailAdmin />} />
            <Route path="users" element={<UserAdmin />} />
          </Route>
          {/* USER */}
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/order" element={<Order />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
      </div>
      {/*Ẩn Footer nếu là admin */}
      {!isAdmin && <Footer />}
    </div>
  );
}


//App chính
function App() {
  return (
    <Router>
      <Layout />
    </Router>

  );
}

export default App;