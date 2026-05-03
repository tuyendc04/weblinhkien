import { useState } from "react";
import "./chat.css";

function ChatBox() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: "bot", text: "Xin chào! Tôi có thể giúp gì cho bạn?" }
    ]);
    const [input, setInput] = useState("");

    const getBotReply = (text) => {
        const msg = text.toLowerCase();

        const replies = {
            hello: [
                "Xin chào 👋 Tôi có thể giúp gì cho bạn?",
                "Chào bạn! Bạn cần hỗ trợ gì?",
            ],
            cart: [
                "Bạn có thể vào giỏ hàng để kiểm tra sản phẩm nhé 🛒",
                "Giỏ hàng nằm ở góc trên bên phải màn hình đó!",
            ],
            order: [
                "Bạn vào mục 'Đơn hàng của tôi' để xem chi tiết nhé 📦",
                "Tôi đã lưu đơn hàng của bạn, bạn kiểm tra lại nhé!",
            ],
            payment: [
                "Bạn có thể chọn COD hoặc chuyển khoản khi thanh toán 💳",
                "Shop hỗ trợ thanh toán khi nhận hàng nhé!",
            ],
            product: [
                "Bạn muốn tìm sản phẩm nào? Tôi có thể gợi ý giúp bạn 🔍",
                "Shop có nhiều linh kiện, bạn thử tìm theo danh mục nhé!",
            ],
            default: [
                "Tôi chưa hiểu rõ ý bạn. Bạn nói rõ hơn giúp mình nhé!",
                "Bạn có thể mô tả chi tiết hơn không?",
                "Bạn có thể đặt các câu hỏi về sản phẩm, đơn hàng và thanh toán.",
            ]
        };

        if (msg.includes("hello") || msg.includes("hi")) {
            return replies.hello[Math.floor(Math.random() * replies.hello.length)];
        }

        if (msg.includes("cart") || msg.includes("giỏ")) {
            return replies.cart[Math.floor(Math.random() * replies.cart.length)];
        }

        if (msg.includes("order") || msg.includes("đơn")) {
            return replies.order[Math.floor(Math.random() * replies.order.length)];
        }

        if (msg.includes("pay") || msg.includes("thanh toán")) {
            return replies.payment[Math.floor(Math.random() * replies.payment.length)];
        }

        if (msg.includes("product") || msg.includes("sản phẩm")) {
            return replies.product[Math.floor(Math.random() * replies.product.length)];
        }

        return replies.default[Math.floor(Math.random() * replies.default.length)];
    };
    const sendMessage = () => {
        if (!input.trim()) return;

        const userMsg = { from: "user", text: input };
        setMessages(prev => [...prev, userMsg]);

        const botReply = getBotReply(input);

        setInput("");

        setTimeout(() => {
            setMessages(prev => [
                ...prev,
                { from: "bot", text: botReply }
            ]);
        }, 600);
    };

    return (
        <>
            {/* Nút chat nổi */}
            <div className="chat-button" onClick={() => setOpen(!open)}>
                💬 Chat
            </div>

            {/* Box chat */}
            {open && (
                <div className="chat-box">
                    <div className="chat-header">
                        Hỗ trợ khách hàng
                        <span onClick={() => setOpen(false)}>✖</span>
                    </div>

                    <div className="chat-body">
                        {messages.map((m, i) => (
                            <div
                                key={i}
                                className={m.from === "user" ? "msg user" : "msg bot"}
                            >
                                {m.text}
                            </div>
                        ))}
                    </div>

                    <div className="chat-footer">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Nhập tin nhắn..."
                        />
                        <button onClick={sendMessage}>Gửi</button>
                    </div>
                </div>
            )}
        </>
    );
}

export default ChatBox;