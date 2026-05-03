import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Cart.css";

function SearchPage() {

    const [products, setProducts] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();

    const query = new URLSearchParams(location.search);
    const keyword = query.get("keyword") || "";

    useEffect(() => {
        fetch("http://localhost:8080/api/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <div className="cart-container">

            <h1><img src="http://localhost:8080/uploads/find.png" alt="Search" width="30" height="30" /> Kết quả tìm: "{keyword}"</h1>

            {filtered.length === 0 ? (
                <p>Không tìm thấy sản phẩm</p>
            ) : (
                <div>

                    {filtered.map(p => (
                        <div className="cart-item" key={p.id}>

                            <img
                                src={`http://localhost:8080/uploads/${p.image}`}
                                alt={p.name}
                                width="100"
                            />

                            <div className="cart-info">
                                <h3>{p.name}</h3>
                                <p>{p.price} VND</p>
                            </div>

                            <button
                                onClick={() => navigate(`/product/${p.id}`)}
                                style={{
                                    background: "#007bff",
                                    color: "#fff",
                                    border: "none",
                                    padding: "8px 12px",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >
                                Xem chi tiết
                            </button>

                        </div>
                    ))}

                </div>
            )}
        </div>
    );
}

export default SearchPage;