import { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        axios.post("http://localhost:8080/api/login", {
            username,
            password
        }).then(res => {
            if (res.data) {
                localStorage.setItem("user", JSON.stringify(res.data));
                alert("Đăng nhập thành công");

                // PHÂN QUYỀN TẠI ĐÂY
                if (res.data.role === "ADMIN") {
                    window.location.href = "/admin";
                } else {
                    window.location.href = "/";
                }

            } else {
                alert("Sai tài khoản");
            }
        });
    };
    return (
        <div className="formnhap" >
    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Đăng nhập
    </h2>

    <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
        Username :
        <input
            onChange={e => setUsername(e.target.value)}
            
        />
    </h3>

    <h3 style={{ fontSize: "16px", marginBottom: "15px" }}>
        Password :
        <input
            type="password"
            onChange={e => setPassword(e.target.value)}
        />
    </h3>

    <button onClick={handleLogin}> Đăng nhập </button>
</div>
    );
}

export default Login;