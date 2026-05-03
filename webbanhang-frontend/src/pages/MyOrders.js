import { useEffect, useState } from "react";
import axios from "axios";
import "./MyOrders.css";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [details, setDetails] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
    useEffect(() => {
        if (!user) return;

        axios.get(`http://localhost:8080/api/orders/user/${user.id}`)
            .then(res => setOrders(res.data))
            .catch(err => console.log(err));
    }, [user]);

    // xem chi tiết
    const viewDetail = async (order) => {
        setSelectedOrder(order);

        const res = await axios.get(
            `http://localhost:8080/api/orders/${order.id}`
        );

        setDetails(res.data);
    };

    return (
        <div className="myorders-container">
            <h1>🧾 Đơn hàng của tôi</h1>

            {orders.length === 0 ? (
                <p>Chưa có đơn hàng</p>
            ) : (
                orders.map(o => (
                    <div className="order-card" key={o.id}>
                        <div className="order-row">
                            <span><b>Mã đơn:</b> #{o.id}</span>
                            <span><b>Tổng:</b> {o.total} VND</span>
                            <span className={`status ${o.status}`}>
                                {o.status}
                            </span>
                        </div>

                        <button
                            className="btn-view"
                            onClick={() => viewDetail(o)}
                        >
                            Xem chi tiết
                        </button>
                    </div>
                ))
            )}

            {/* POPUP CHI TIẾT đơn hàng */}
            {selectedOrder && (
                <div className="modal">
                    <div className="modal-content">

                        <h2>📄 Đơn hàng #{selectedOrder.id}</h2>

                        <p><b>Họ tên:</b> {selectedOrder.fullName}</p>
                        <p><b>SĐT:</b> {selectedOrder.phone}</p>
                        <p><b>Địa chỉ:</b> {selectedOrder.address}</p>
                        <p><b>Thanh toán:</b> {selectedOrder.paymentMethod}</p>
                        <p><b>Trạng thái:</b> {selectedOrder.status}</p>

                        <hr />

                        <h3>Sản phẩm:</h3>

                        {details.map(d => (
                            <div className="product-item" key={d.id}>
                                <p><b>{d.productName}</b></p>
                                <p>Số lượng: {d.quantity}</p>
                                <p>Giá: {d.price} VND</p>
                            </div>
                        ))}

                        <h3 className="total">
                            Tổng: {selectedOrder.total} VND
                        </h3>

                        <button
                            className="btn-close"
                            onClick={() => setSelectedOrder(null)}
                        >
                            Đóng
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
}

export default MyOrders;