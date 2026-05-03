import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {

  const [products, setProducts] = useState([]);

  // lấy user 1 lần
  const user = JSON.parse(localStorage.getItem("user"));

  // load sản phẩm
  useEffect(() => {
    axios.get("http://localhost:8080/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  //thêm giỏ hàng (API)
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
        <h1 style={{ textAlign: "center" }}>
          Shop Linh Kiện Hùng Anh
        </h1>
      </div>
      <div className="banner" style={{ textAlign: "center", margin: "20px 0" }}>
        <img src="http://localhost:8080/uploads/Banner_linhkien.jpg" alt="Banner" width={'95%'} height={'300px'} />
      </div>
      

      <h1  style={{ textAlign: "center", margin: "20px 0" }}>Sản phẩm nổi bật</h1>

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