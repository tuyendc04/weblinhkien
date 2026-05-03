import { useEffect, useState } from "react";
import axios from "axios";

function UserAdmin() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        axios.get("http://localhost:8080/api/users")
            .then(res => setUsers(res.data))
            .catch(err => console.log(err));
    };

    // xoá
    const handleDelete = (id) => {
        if (window.confirm("Xoá tài khoản?")) {
            axios.delete(`http://localhost:8080/api/users/${id}`)
                .then(() => loadUsers());
        }
    };

    // khoá / mở
    const handleToggle = (id) => {
        axios.put(`http://localhost:8080/api/users/toggle/${id}`)
            .then(() => loadUsers());
    };

    return (
        <div>
            <h2>Quản lý người dùng</h2>

            <table border="1" width="100%" >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tài khoản</th>
                        <th style={{ width: '20%', padding:'10px'}}>Role</th>
                        <th style={{ width: '10%', padding:'10px'}}>Trạng thái</th>
                        <th  style={{ width: '20%', padding:'10px'}}>Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td style={{ textAlign: "center" , padding:'10px'}}>{u.id}</td>
                            <td style={{paddingLeft:'10px'}}>{u.username}</td>
                            <td style={{textAlign: "center"}}>{u.role}</td>

                            <td style={{ textAlign: "center" , padding:'10px'}}>
                                {u.enabled ? "Hoạt động" : "Đã khoá"}
                            </td>

                            <td style={{textAlign:"center"}}>
                                <button onClick={() => handleToggle(u.id)} style={{ marginRight: "5px"}}>
                                    {u.enabled ? "Khoá" : "Mở"}
                                </button>

                                <button onClick={() => handleDelete(u.id)}>
                                    Xoá
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserAdmin;