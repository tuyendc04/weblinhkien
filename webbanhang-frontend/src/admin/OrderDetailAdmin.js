import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./OrderDetailAdmin.css";
function OrderDetailAdmin() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [details, setDetails] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const o = await axios.get(`http://localhost:8080/api/orders`);
        const found = o.data.find(i => i.id === Number(id));
        setOrder(found);

        const d = await axios.get(`http://localhost:8080/api/orders/${id}`);
        setDetails(d.data);
    };

    const updateStatus = async (status) => {

        if (order.status === "completed" || order.status === "cancelled") {
            alert("Đơn này đã kết thúc, không thể thay đổi");
            return;
            
        }

        // logic thứ tự
        if (order.status === "pending" && status !== "confirmed") {
            alert("Phải xác nhận trước");
            return;
        }

        if (order.status === "confirmed" &&
            !(status === "completed" || status === "cancelled")) {
            alert("Chỉ được hoàn thành hoặc không thành công");
            return;
        }

        await axios.put(`http://localhost:8080/api/orders/status/${id}`, {
            status: status
        });

        loadData();
    };
    const getBtnClass = (btnStatus) => {
        return order.status === btnStatus ? "active" : "";
    };

    if (!order) return <p>Loading...</p>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>📄 Chi tiết đơn #DH{order.id}</h1>

            <p><b>Người nhận:</b> {order.fullName}</p>
            <p><b>SĐT:</b> {order.phone}</p>
            <p><b>Địa chỉ:</b> {order.address}</p>
            <p><b>Thanh toán:</b> {order.paymentMethod}</p>
            <p><b>Trạng thái:</b> {order.status}</p>

            <hr />

            {/* ===== NÚT TRẠNG THÁI ===== */}
            <div className="status-buttons">
                <button className={getBtnClass("pending")} onClick={() => updateStatus("pending")}>
                    Chờ xác nhận
                </button>

                <button className={getBtnClass("confirmed")} onClick={() => updateStatus("confirmed")}>
                    Xác nhận
                </button>

                <button className={getBtnClass("completed")} onClick={() => updateStatus("completed")} >
                    Hoàn thành
                </button>

                <button className={getBtnClass("cancelled")} onClick={() => updateStatus("cancelled")}>
                    Không thành công
                </button>
            </div>
            <h3>Sản phẩm:</h3>

            {details.map(d => (
                <div key={d.id}>
                    <p><b>{d.productName}</b></p>
                    <p>Số lượng: {d.quantity}</p>
                    <p>Giá: {d.price} VND</p>
                </div>
            ))}

            <h2>Tổng: {order.total} VND</h2>
        </div>
    );
}

export default OrderDetailAdmin;