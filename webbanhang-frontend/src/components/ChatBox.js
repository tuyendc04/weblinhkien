import { useState } from "react";
import axios from "axios";
import "./chat.css";

function ChatBox() {

    const [open, setOpen] = useState(false);

    const [messages, setMessages] = useState([
        {
            from: "bot",
            text: "Xin chào 👋 Tôi là chatbot hỗ trợ"
        }
    ]);

    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {

        if (!input.trim()) return;

        const question = input;

        setMessages(prev => [
            ...prev,
            {
                from: "user",
                text: question
            }
        ]);

        setInput("");

        setLoading(true);

        try {

            const res = await axios.post(
                "http://localhost:8080/api/chat",
                {
                    message: question
                }
            );

            setMessages(prev => [
                ...prev,
                {
                    from: "bot",
                    text: res.data
                }
            ]);

        } catch (err) {

            setMessages(prev => [
                ...prev,
                {
                    from: "bot",
                    text: "Lỗi chatbot"
                }
            ]);
        }

        setLoading(false);
    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {
            sendMessage();
        }
    };

    return (
        <>
            <div
                className="chat-button"
                onClick={() => setOpen(!open)}
            >
                💬 Chat
            </div>

            {open && (

                <div className="chat-box">

                    <div className="chat-header">

                        Hỗ trợ khách hàng

                        <span onClick={() => setOpen(false)}>
                            ✖
                        </span>

                    </div>

                    <div className="chat-body">

                        {messages.map((m, i) => (

                            <div
                                key={i}
                                className={
                                    m.from === "user"
                                        ? "msg user"
                                        : "msg bot"
                                }
                            >
                                {m.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="msg bot">
                                Đang trả lời...
                            </div>
                        )}

                    </div>

                    <div className="chat-footer">

                        <input
                            value={input}
                            onChange={(e) =>
                                setInput(e.target.value)
                            }
                            onKeyDown={handleKeyDown}
                            placeholder="Nhập tin nhắn..."
                        />

                        <button onClick={sendMessage}>
                            Gửi
                        </button>

                    </div>

                </div>
            )}
        </>
    );
}

export default ChatBox;