import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./CategoryPage.css";

function CategoryPage() {
    const { id } = useParams();
    const [products, setProducts] = useState([]);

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

                            <button>Mua ngay</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CategoryPage;