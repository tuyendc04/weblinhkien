import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./CategoryPage.css";

function CategoryPage() {
    const { id } = useParams();
    const [products, setProducts] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    const addToCart = async (product) => {
    if (!user) {
        alert("Vui lòng đăng nhập");
        return;
    }
    try {
        await axios.post(
            "http://localhost:8080/api/cart",
            {
                userId: user.id,
                productId: product.id,
                quantity: 1
            }
        );
        alert("Đã thêm vào giỏ");
        window.dispatchEvent(
            new Event("cartUpdated")
        );
    } catch (err) {
        console.log(err);
        alert("Lỗi thêm giỏ hàng");
    }
};

    useEffect(() => {
        fetch(`http://localhost:8080/api/products/category/${id}`)
            .then(res => res.json())
            .then(data => setProducts(data));
    }, [id]);

    return (
        <div className="category-container">
            <h2 className="category-title">Danh sách sản phẩm</h2>
            {products.length === 0 ? (
                <p>Không có sản phẩm</p>
            ) : (
                <div className="product-grid">
                    {products.map(p => (
                        <div className="product-card" key={p.id}>
                            <Link to={`/product/${p.id}`}>
                                <img
                                    src={`http://localhost:8080/uploads/${p.image}`}
                                    alt={p.name}
                                />
                                <h3>{p.name}</h3>
                            </Link>
                            <p className="price">
                                {p.price.toLocaleString()} VND
                            </p>
                            <button onClick={() => addToCart(p)}>
                                Thêm vào giỏ
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CategoryPage;