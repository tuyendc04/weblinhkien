import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./home.css";

const banners = [
    "Banner_linhkien.jpg",
    "banner2.jpg",
    "banner3.jpg"
  ];

function Home() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  

  const [currentBanner, setCurrentBanner] = useState(0);

  const categoryImages = {
    1: "cpu1.webp",
    2: "mainboard.webp",
    3: "ram.webp",
    4: "ssd.webp",
    5: "gpu.webp",
    6: "case.webp"
  };

  const user = JSON.parse(localStorage.getItem("user"));
  // load sản phẩm
  useEffect(() => {
    axios.get("http://localhost:8080/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);
  // load danh mục
  useEffect(() => {
    fetch("http://localhost:8080/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner(prev => prev === banners.length - 1 ? 0 : prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // thêm giỏ hàng
  const addToCart = async (product) => {
    if (!user) {
      alert("Vui lòng đăng nhập");
      return;
    }
    try {
      await axios.post("http://localhost:8080/api/cart", {
        userId: user.id,
        productId: product.id,
        quantity: 1
      });
      alert("Đã thêm vào giỏ");
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log(err);
      alert("Lỗi thêm giỏ hàng");
    }
  };

  return (
    <div>
      <div className="logo" style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
        <h1>Shop Linh Kiện Hùng Anh</h1>
      </div>

      {/* BANNER */}
      <div className="banner"  >
        <img
          src={`http://localhost:8080/uploads/${banners[currentBanner]}`}
          alt="Banner"
          className="banner-image"
        />
      </div>

      <div className="category-section">
        <h1 style={{ textAlign: "center", margin: "30px 0" }}>Danh mục sản phẩm</h1>

        <div className="category-slider">
          <button
            className="slide-btn" onClick={() => {
              document.querySelector(".category-track").scrollBy({ left: -300, behavior: "smooth" });
            }}
          >
            ❮
          </button>

          <div className="category-track">
            {categories.map(c => (
              <Link
                to={`/category/${c.id}`}
                className="category-card"
                key={c.id}
              >
                <img src={`http://localhost:8080/uploads/${categoryImages[c.id]}`} alt={c.name} />
                <h3>{c.name}</h3>
              </Link>
            ))}
          </div>

          <button
            className="slide-btn"
            onClick={() => {
              document.querySelector(".category-track").scrollBy({ left: 300, behavior: "smooth" });
            }}
          >
            ❯
          </button>
        </div>

      </div>

      <h1 style={{ textAlign: "center", margin: "30px 0" }} >
        Sản phẩm nổi bật
      </h1>

      <div className="product-list">
        {products.map(p => (
          <div className="product-card" key={p.id}>
            <Link to={`/product/${p.id}`}>
              <img
                src={`http://localhost:8080/uploads/${p.image}`}
                alt={p.name}
                onError={(e) => e.target.src = "/images/no-image.png"}
              />
              <h3>{p.name}</h3>
            </Link>

            <p>{p.price} VND</p>

            <button onClick={() => addToCart(p)}>
              Thêm vào giỏ
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;