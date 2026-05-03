import { useState } from "react";
import "./Contact.css";

function Contact() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !message) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        alert("Gửi liên hệ thành công!");

        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <div className="contact-container">

            <h1>📞 Liên hệ với chúng tôi</h1>

            <div className="contact-content">

                {/* ===== FORM ===== */}
                <form className="contact-form" onSubmit={handleSubmit}>
                    <h2>Gửi tin nhắn</h2>

                    <input
                        type="text"
                        placeholder="Họ và tên"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />

                    <textarea
                        placeholder="Nội dung..."
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                    />

                    <button type="submit">Gửi</button>
                </form>

                {/* ===== INFO ===== */}
                <div className="contact-info">
                    <h2>Thông tin liên hệ</h2>

                    <p>📍 Địa chỉ: Hà Nội, Việt Nam</p>
                    <p>📞 Hotline: 0963 072 171</p>
                    <p>📧 Email: support@weblinhkien.com</p>

                    {/* MAP giả */}
                    <iframe
                        title="map"
                        src="https://www.google.com/maps?q=Ha+Noi&output=embed"
                    ></iframe>
                </div>

            </div>
        </div>
    );
}

export default Contact;