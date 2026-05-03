import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";
function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const navigate = useNavigate();

    const handleRegister = () => {
        if (!username || !password || !fullName) {
            alert("Nhập đầy đủ thông tin");
            return;
        }
        axios.post("http://localhost:8080/api/register", {
            username,
            password,
            fullName,
            phone,
            email,
            address,
            birthDate
        }).then(res => {
            alert(res.data);
            navigate("/login");
        }).catch(err => {
            console.log(err);
            alert("Lỗi đăng ký");
        });
    };
    return (
        <div className="formdky">
            <h2>Đăng ký</h2>
            <div className="formgroup">
                <h3>Username : </h3>
                <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>Password : </h3>
                <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>Họ tên:  </h3>
                <input onChange={e => setFullName(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>SĐT:  </h3>
                <input onChange={e => setPhone(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>Email:  </h3>
                <input onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>Địa chỉ:  </h3>
                <input onChange={e => setAddress(e.target.value)} />
            </div>
            <div className="formgroup">
                <h3>Ngày sinh:  </h3>
                <input type="date" onChange={e => setBirthDate(e.target.value)} />
            </div>


            <button onClick={handleRegister}>Đăng ký</button>
        </div>
    );
}

export default Register;