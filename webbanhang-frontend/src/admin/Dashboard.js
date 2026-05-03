import { useEffect, useState } from "react";
import axios from "axios";
import "./dashboard.css";
function Dashboard() {

    const [data, setData] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        soldProducts: 0,
        chart: []
    });
    useEffect(() => {
        axios.get("http://localhost:8080/api/admin/dashboard")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);
    return (
        <div>
            <h1>📊 Dashboard</h1>

            <div style={{ display: "flex", gap: "20px" }}>
                <div className="card">
                    <h3>💰 Doanh thu</h3>
                    <p>{data.totalRevenue || 0} VND</p>
                </div>

                <div className="card">
                    <h3>📦 Đơn hàng</h3>
                    <p>{data.totalOrders}</p>
                </div>

                <div className="card">
                    <h3>🛒 Sản phẩm bán</h3>
                    <p>{data.soldProducts || 0}</p>
                </div>
            </div>
        </div>
    );
}
export default Dashboard;