import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Payment() {

    const { id } = useParams();
    const navigate = useNavigate();

    const success = async () => {
        await axios.put(`http://localhost:8080/api/orders/status/${id}`, {
            status: "confirmed"
        });

        alert("Thanh toán thành công");
        navigate("/my-orders");
    };

    const fail = async () => {
        await axios.put(`http://localhost:8080/api/orders/status/${id}`, {
            status: "cancelled"
        });

        alert("Thanh toán thất bại");
        navigate("/");
    };

    return (
        <div style={{ textAlign: "center", padding: "50px" }}>

            <h1>Thanh toán đơn #{id}</h1>

            <p>Ngân hàng: MB Bank</p>
            <p>STK: 123456789</p>
            <p>Nội dung: DH{id}</p>

            <img src="/qr.png" width="200" alt="QR thanh toán" />

            <br /><br />

            <button onClick={success}>Thành công</button>
            <button onClick={fail} style={{ marginLeft: 10 }}>
                Hủy
            </button>

        </div>
    );
}

export default Payment;