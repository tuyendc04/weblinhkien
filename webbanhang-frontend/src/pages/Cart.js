import { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

function Cart() {

    const [cart, setCart] = useState([]);
    const [selected, setSelected] = useState([]);

    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
    if (!user) return;

    const loadCart = () => {
        axios.get(`http://localhost:8080/api/cart/${user.id}`)
            .then(res => setCart(res.data))
            .catch(err => console.log(err));
    };

    loadCart();
}, [user]);

    const loadCart = () => {
        axios.get(`http://localhost:8080/api/cart/${user.id}`)
            .then(res => setCart(res.data))
            .catch(err => console.log(err));
    };

    const toggleSelect = (id) => {
        setSelected(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        );
    };

    const removeItem = async (id) => {
        await axios.delete(`http://localhost:8080/api/cart/${id}`);
        setCart(prev => prev.filter(item => item.id !== id));
        setSelected(prev => prev.filter(i => i !== id));
    };

    const increaseQty = async (item) => {
        await axios.put(`http://localhost:8080/api/cart/${item.id}`, {
            quantity: item.quantity + 1
        });
        loadCart();
    };

    const decreaseQty = async (item) => {
        if (item.quantity <= 1) return;

        await axios.put(`http://localhost:8080/api/cart/${item.id}`, {
            quantity: item.quantity - 1
        });
        loadCart();
    };

    const getTotal = () => {
        return cart.reduce((sum, item) => {
            if (selected.includes(item.id)) {
                return sum + item.product.price * item.quantity;
            }
            return sum;
        }, 0);
    };

    const handleOrder = () => {

        if (selected.length === 0) {
            alert("Chọn sản phẩm trước");
            return;
        }

        const selectedItems = cart.filter(item =>
            selected.includes(item.id)
        );

        const cartIds = selectedItems.map(i => i.id);

        navigate("/order", {
            state: {
                cartIds: cartIds,
                items: selectedItems
            }
        });
    };

    return (
        <div className="cart-container" >
            <h1>🛒 Giỏ hàng</h1>

            {cart.length === 0 ? (
                <p>Chưa có sản phẩm</p>
            ) : (
                <div>

                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>

                            <input
                                type="checkbox"
                                checked={selected.includes(item.id)}
                                onChange={() => toggleSelect(item.id)}
                            />

                            <img
                                src={`http://localhost:8080/uploads/${item.product.image}`}
                                alt={item.product.name}
                                width="100"
                            />

                            <div className="cart-info">
                                <h3>{item.product.name}</h3>
                                <p>{item.product.price} VND</p>

                                <button onClick={() => decreaseQty(item)}>-</button>
                                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                                <button onClick={() => increaseQty(item)}>+</button>
                            </div>

                            <button onClick={() => removeItem(item.id)}>
                                Xóa
                            </button>
                        </div>
                    ))}

                    <h2>Tổng tiền: {getTotal()} VND</h2>
                    <button onClick={handleOrder}>
                        Đặt hàng
                    </button>

                </div>
            )}
        </div>
    );
}

export default Cart;