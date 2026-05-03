import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:8080/api/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);
  const addToCart = async (product) => {
  const user = JSON.parse(localStorage.getItem("user"));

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
  <div className="content">
    <h2>/{product.name}</h2>

    <div className="chitiet">
      
      <img
        src={`http://localhost:8080/uploads/${product.image}`}
        alt={product.name}
      />

      <div className="chitiet-info">
        <h2>{product.name}</h2>
        <p className="price">{product.price} VND</p>

        <button onClick={() => addToCart(product)}>
          Thêm vào giỏ
        </button>
      </div>
    </div>

    <div className="description-box">
      <h3>Thông tin chi tiết</h3>
      <p>{product.description}</p>
    </div>

  </div>
);
}

export default ProductDetail;