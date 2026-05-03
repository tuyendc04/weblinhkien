import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Order() {

    const [showQR, setShowQR] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { cartIds, items } = location.state || {};
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("cod");

    const user = JSON.parse(localStorage.getItem("user"));
    useEffect(() => {
        if (!user) return;
        axios.get(`http://localhost:8080/api/profile/${user.id}`)
            .then(res => {
                const p = res.data;
                if (!p) return;

                setFullName(p.fullName || "");
                setPhone(p.phone || "");
                setAddress(p.address || "");
            })
            .catch(err => console.log(err));

    }, [user]);

    const getTotal = () => {
        if (!items) return 0;

        return items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );
    };

    const handleOrder = async () => {

        if (!fullName || !phone || !address) {
            alert("Nhập đầy đủ thông tin");
            return;
        }
        if (paymentMethod === "bank") {
            setShowQR(true);
            return;
        }

        try {
            await axios.post("http://localhost:8080/api/orders", {
                userId: user.id,
                fullName,
                phone,
                address,
                paymentMethod,
                cartIds
            });

            alert("Đặt hàng thành công");

            navigate("/");

        } catch (err) {
            console.log(err);
            alert("Lỗi đặt hàng");
        }
    };
    const confirmQR = async () => {
        try {
            await axios.post("http://localhost:8080/api/orders", {
                userId: user.id,
                fullName,
                phone,
                address,
                paymentMethod,
                cartIds
            });

            alert("Thanh toán thành công");
            setShowQR(false);
            navigate("/my-orders");

        } catch (err) {
            console.log(err);
            alert("Lỗi thanh toán");
        }
    };

    return (

        <>
            <div className="form_thanhtoan" style={{ maxWidth: "650px", height: "auto", margin: "30px auto", border: "1px solid #e0e0e0", padding: "25px", borderRadius: "10px", backgroundColor: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontFamily: "Arial" }}>
                <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}> Thanh toán </h2>

                <h3 style={{ marginBottom: "10px", color: "#444" }}> Sản phẩm đặt hàng </h3>

                {items && items.map(item => (
                    <div key={item.product.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #f2f2f2", fontSize: "14px" }}>
                        <p style={{ margin: 0 }}>
                            {item.product.name}
                        </p>
                        <p style={{ margin: 0 }}>
                            {item.quantity} x {item.product.price} VND
                        </p>
                    </div>
                ))}

                <h3 style={{ marginTop: "20px", color: "#444" }}> Thông tin giao hàng</h3>

                <h3 style={{ marginBottom: "8px", fontSize: "16px" }}>
                    Họ tên:
                    <input
                        placeholder="Họ tên"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        style={{
                            marginLeft: "10px",
                            padding: "8px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            width: "60%"
                        }}
                    />
                </h3>

                <h3 style={{ marginBottom: "8px", fontSize: "16px" }}>
                    SĐT:
                    <input
                        placeholder="SĐT"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        style={{
                            marginLeft: "32px",
                            padding: "8px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            width: "60%"
                        }}
                    />
                </h3>

                <h3 style={{ marginBottom: "8px", fontSize: "16px" }}>
                    Địa chỉ:
                    <input
                        placeholder="Địa chỉ"
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        style={{
                            marginLeft: "10px",
                            padding: "8px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            width: "60%"
                        }}
                    />
                </h3>

                <h3 style={{ marginBottom: "10px", fontSize: "16px" }}>
                    Phương thức thanh toán:
                    <select
                        value={paymentMethod}
                        onChange={e => setPaymentMethod(e.target.value)}
                        style={{
                            marginLeft: "10px",
                            padding: "8px",
                            borderRadius: "5px",
                            border: "1px solid #ccc"
                        }}
                    >
                        <option value="cod">Thanh toán khi nhận hàng</option>
                        <option value="bank">Thanh toán bằng Qr Code</option>
                    </select>
                </h3>

                <h3 style={{ marginTop: "20px", color: "#333" }}>
                    Tổng tiền:{" "}
                    <span style={{ color: "red" }}>
                        {getTotal()} VND
                    </span>
                </h3>

                <button
                    onClick={handleOrder}
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginTop: "15px",
                        backgroundColor: "#28a745",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "16px",
                        cursor: "pointer"
                    }}
                >
                    Xác nhận đặt hàng
                </button>

            </div>
            {showQR && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.5)"
                }}>
                    <div style={{
                        background: "#fff",
                        padding: "20px",
                        width: "320px",
                        margin: "100px auto",
                        textAlign: "center",
                        borderRadius: "10px"
                    }}>
                        <h3>Quét QR để thanh toán</h3>

                        <img
                            src="https://img.vietqr.io/image/970415-109877669031-compact.png"
                            width="200"
                            alt="QR"
                        />

                        <p>TA KHAC TUYEN</p>
                        <p style={{ fontStyle: "normal", fontSize: "14px", paddingTop: "5px" }}>Tài khoản:109877669031<br />
                            Nội dung:SĐT đặt hàng</p>
                        <p style={{ color: "red", fontWeight: "bold", fontSize: "10px", padding: "10px" }}>
                            Lưu ý: Sau khi thanh toán xong, vui lòng nhấn "Đã thanh toán" để xác nhận đơn hàng.
                        </p>

                        <button
                            onClick={confirmQR}
                            style={{ marginRight: 10, background: "green", color: "#fff" }}
                        >
                            Đã thanh toán
                        </button>

                        <button
                            onClick={() => setShowQR(false)}
                            style={{ background: "red", color: "#fff" }}
                        >
                            Hủy
                        </button>
                    </div>
                </div>
            )}
        </>
    );

}

export default Order;