import "./header.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function Header() {

    const [categories, setCategories] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggest, setShowSuggest] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8080/api/categories")
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.log(err));
    }, []);
    useEffect(() => {
        const delay = setTimeout(() => {
            if (keyword.trim() === "") {
                setSuggestions([]);
                return;
            }

            fetch("http://localhost:8080/api/products")
                .then(res => res.json())
                .then(data => {
                    const result = data.filter(p =>
                        p.name.toLowerCase().includes(keyword.toLowerCase())
                    );
                    setSuggestions(result.slice(0, 5)); // chỉ lấy 5 cái
                });
        }, 300); // debounce

        return () => clearTimeout(delay);
    }, [keyword]);

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };
    const handleSearch = () => {
        if (keyword.trim() !== "") {
            navigate(`/search?keyword=${keyword}`);
            setShowSuggest(false);
        }
    };

    return (
        <div className="Header">
            <div className="logo" style={{ paddingRight: '10px' }}>
                <img src="http://localhost:8080/uploads/logo.png" alt="logo" width={'70px'} height={'70px'} style={{ borderRadius: '20px', }} />
            </div>
            <div className="Menu">
                <ul>
                    <li><Link to="/">Trang chủ</Link></li>

                    <li className="dropdown">
                        Danh mục
                        <ul className="submenu">
                            {categories.map(c => (
                                <li key={c.id}>
                                    <Link to={`/category/${c.id}`}>{c.name}</Link>
                                </li>))}
                        </ul>
                    </li>

                    <li><Link to="/about">Giới thiệu</Link></li>
                    <li><Link to="/contact">Liên hệ</Link></li>
                </ul>
            </div>

            <div className="Search" style={{ position: "relative" }}>
                <input
                    type="text"
                    placeholder=" Tìm sản phẩm..."
                    value={keyword}
                    onChange={e => {
                        setKeyword(e.target.value);
                        setShowSuggest(true);
                    }}
                    onKeyDown={e => e.key === "Enter" && handleSearch()}
                />

                {showSuggest && suggestions.length > 0 && (
                    <div className="suggest-box">
                        {suggestions.map(p => (
                            <div
                                key={p.id}
                                className="suggest-item"
                                onClick={() => {
                                    navigate(`/product/${p.id}`);
                                    setShowSuggest(false);
                                }}
                            >
                                {p.name}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="Cart">
                <Link to="/cart" className="cart-icon">
                    <img src="http://localhost:8080/uploads/cart.png" alt="Cart" width="25" />
                </Link>
                <Link to="/my-orders" className="order-icon">
                    <img src="http://localhost:8080/uploads/booking.png" alt="Orders" width="25" />

                </Link>
            </div>

            <div className="account">
                {user ? (
                    <>
                        <span>{user.username}</span>
                        <button onClick={logout}>Đăng xuất</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" >Đăng nhập </Link>
                        <Link to="/register">Đăng ký</Link>
                    </>
                )}
            </div>
        </div>
    );
}

export default Header;