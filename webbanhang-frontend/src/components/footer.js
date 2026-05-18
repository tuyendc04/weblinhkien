import "./footer.css";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <h1 style={{ textAlign: "center" }}>Shop Linh Kiện Hùng Anh</h1>
            <hr />
            <div className="footer-container">


                <div className="footer-column">
                    <h3>Về chúng tôi</h3>
                    <div className="line"></div>
                    <p><Link to="/about">Giới thiệu</Link></p>
                    <p><Link to="/contact">Liên hệ</Link></p>
                    <p>Email: hunganhstore@gmail.com</p>
                    <p>SDT: 0987654321</p>
                </div>

                <div className="footer-column">
                    <h3>Sản phẩm</h3>
                    <div className="line"></div>
                    <p><Link to="/category/1">CPU</Link></p>
                    <p><Link to="/category/2">MainBoard</Link></p>
                    <p><Link to="/category/3">Ram</Link></p>
                    <p><Link to="/category/4">Ổ cứng</Link></p>
                    <p><Link to="/category/5">Card màn hình</Link></p>
                    <p><Link to="/category/6">Case máy tính</Link></p>
                </div>

                <div className="footer-column">
                    <h3>Cửa hàng</h3>
                    <div className="line"></div>
                    <a href="https://philong.com.vn/media/news/1001_0quattannhietmaytinh.JPG"
                        target="_blank"
                        rel="noopener noreferrer"
                    > <p>Hình ảnh</p> </a>
                </div>

                <div className="footer-column">
                    <div className="footer-column">
                        <h3>Địa chỉ</h3>
                        <iframe
                            title="Google Map"
                            src="https://www.google.com/maps?q=Đại+học+Công+Nghiệp+Hà+Nội&output=embed"
                            width="100%"
                            height="250"
                            style={{ border: 0, borderRadius: "10px" }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Shop Linh Kiện Hùng Anh. Create by Tạ Khắc Tuyển.
                </p>

                <div className="social-icons">
                    <a href="https://www.facebook.com/tuyen.ta.98892615?locale=vi_VN" target="_blank" rel="noopener noreferrer">
                        <img src="http://localhost:8080/uploads/facebook.png" alt="Facebook" />
                    </a>
                    <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
                        <img src="http://localhost:8080/uploads/twitter.png" alt="Twitter" />
                    </a>
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                        <img src="http://localhost:8080/uploads/instagram.png" alt="Instagram" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;