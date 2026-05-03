import "./About.css";

function About() {
    return (
        <div className="about-container">

            <h1>🛍️ Giới thiệu về Weblinhkien Hùng Anh</h1>
            <div className="banner" style={{ textAlign: "center", margin: "20px 0" }}>
                <img src="http://localhost:8080/uploads/Banner_linhkien.jpg" alt="Banner" width={'95%'} height={'300px'} />
            </div>

            <p className="intro">
                Weblinhkien Hùng Anh là nền tảng thương mại điện tử chuyên cung cấp các sản phẩm chất lượng
                với giá cả hợp lý, mang đến trải nghiệm mua sắm nhanh chóng và tiện lợi cho khách hàng.
            </p>

            <div className="about-section">
                <h2>🎯 Sứ mệnh</h2>
                <p>
                    Mang đến cho khách hàng những sản phẩm tốt nhất, giá cả cạnh tranh và dịch vụ
                    chăm sóc khách hàng tận tâm.
                </p>
            </div>

            <div className="about-section">
                <h2>🚀 Tầm nhìn</h2>
                <p>
                    Trở thành một trong những nền tảng mua sắm trực tuyến hàng đầu tại Việt Nam.
                </p>
            </div>

            <div className="about-section">
                <h2>💡 Điểm nổi bật</h2>
                <ul>
                    <li>✔ Giao diện dễ sử dụng</li>
                    <li>✔ Đặt hàng nhanh chóng</li>
                    <li>✔ Theo dõi đơn hàng real-time</li>
                    <li>✔ Thanh toán linh hoạt (COD, QR)</li>
                </ul>
            </div>

            <div className="about-section">
                <h2>📞 Liên hệ</h2>
                <p>Email: support@weblinhkien.com</p>
                <p>Hotline: 0123 456 789</p>
            </div>

        </div>
    );
}

export default About;