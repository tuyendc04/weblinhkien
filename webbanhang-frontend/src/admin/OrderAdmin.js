import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OrderAdmin() {

    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        axios.get("http://localhost:8080/api/orders")
            .then(res => setOrders(res.data));
    };

    return (
        <div>
            <h1>📦 Quản lý đơn hàng</h1>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Người nhận</th>
                        <th>SĐT</th>
                        <th>Địa chỉ</th>
                        <th>Tổng tiền</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map(o => (
                        <tr key={o.id}>
                            <td>{o.id}</td>
                            <td>{o.fullName}</td>
                            <td>{o.phone}</td>
                            <td>{o.address}</td>
                            <td>{o.total} VND</td>
                            <td>{o.status}</td>
                            <td>
                                <button onClick={() => navigate(`/admin/orders/${o.id}`)}>
                                    Xem chi tiết
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default OrderAdmin;