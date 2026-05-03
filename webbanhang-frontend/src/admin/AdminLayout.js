import { Link, Outlet } from "react-router-dom";
import "./admin.css";

function AdminLayout() {
    return (
        <div className="admin">
            <div className="sidebar">
                <h2>Admin Panel</h2>
                <Link to="/admin">Trang chủ</Link>
                <Link to="/admin/products">Quản lý sản phẩm</Link>
                <Link to="/admin/categories">Quản lý danh mục</Link>
                <Link to="/admin/orders">Quản lý đơn hàng</Link>
                <Link to="/admin/users">Quản lý người dùng</Link>
                <button onClick={() => {
                    localStorage.removeItem("user");
                    window.location.href = "/";
                }}>
                    Đăng xuất
                </button>
            </div>
            <div className="content">
                <Outlet />
            </div>
        </div>
    );
}

export default AdminLayout;