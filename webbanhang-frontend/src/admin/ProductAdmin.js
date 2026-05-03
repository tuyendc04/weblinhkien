import { useEffect, useState } from "react";
import axios from "axios";
import "./productadmin.css";
function ProductAdmin() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const handleEdit = (p) => {
        setEditingId(p.id);
        setName(p.name);
        setPrice(p.price);
        setCategoryId(p.categoryId);
        setDescription(p.description);
    };

    // load dữ liệu
    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const loadProducts = () => {
        axios.get("http://localhost:8080/api/products")
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    };

    const loadCategories = () => {
        axios.get("http://localhost:8080/api/categories")
            .then(res => setCategories(res.data))
            .catch(err => console.log(err));
    };

    // thêm sản phẩm
    const handleAdd = async () => {

        if (!name || !price || !categoryId) {
            alert("Nhập đầy đủ thông tin");
            return;
        }

        try {
            let fileName = "";

            // upload ảnh
            if (imageFile) {
                const formData = new FormData();
                formData.append("file", imageFile);

                const resUpload = await axios.post(
                    "http://localhost:8080/api/products/upload",
                    formData
                );

                fileName = resUpload.data;
            }

            // thêm sản phẩm
            await axios.post("http://localhost:8080/api/products", {
                name,
                price,
                image: fileName,
                description,
                categoryId
            });

            alert("Thêm thành công");

            // reset form
            setName("");
            setPrice("");
            setCategoryId("");
            setImageFile(null);
            setDescription("");

            loadProducts();

        } catch (err) {
            console.log(err);
            alert("Lỗi thêm sản phẩm");
        }
    };
    //sửa
    const handleUpdate = async () => {
        try {
            let fileName = "";

            if (imageFile) {
                const formData = new FormData();
                formData.append("file", imageFile);

                const resUpload = await axios.post(
                    "http://localhost:8080/api/products/upload",
                    formData
                );

                fileName = resUpload.data;
            } else {
                // giữ ảnh cũ
                const old = products.find(p => p.id === editingId);
                fileName = old.image;
            }

            await axios.put(`http://localhost:8080/api/products/${editingId}`, {
                name,
                price: parseFloat(price),
                image: fileName,
                description,
                categoryId: parseInt(categoryId)
            });

            alert("Cập nhật thành công");

            setEditingId(null);
            setName("");
            setPrice("");
            setCategoryId("");
            setDescription("");
            setImageFile(null);

            loadProducts();

        } catch (err) {
            console.log(err);
            alert("Lỗi update");
        }
    };

    // xoá
    const handleDelete = (id) => {
        if (window.confirm("Xoá sản phẩm?")) {
            axios.delete(`http://localhost:8080/api/products/${id}`)
                .then(() => loadProducts())
                .catch(err => console.log(err));
        }
    };

    return (
        <div>
            <h2>Quản lý sản phẩm</h2>

            {/* FORM */}
            <div className="form_product" style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px", width: "95%" }}>
                <input placeholder="Tên sản phẩm" value={name} onChange={e => setName(e.target.value)} />

                <input type="number" placeholder="Giá" value={price} onChange={e => setPrice(e.target.value)} />

                <input type="file" onChange={e => setImageFile(e.target.files[0])} />

                <textarea placeholder="Mô tả" value={description} onChange={e => setDescription(e.target.value)} />

                <select value={categoryId} onChange={e => setCategoryId(e.target.value)} >
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map(c => (<option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                    ))}
                </select>

                <button onClick={editingId ? handleUpdate : handleAdd} >
                    {editingId ? "Cập nhật" : "Thêm"}
                </button>
            </div>

            {/* TABLE */}
            <table border="1" width="100%">
                <thead>
                    <tr >
                        <th style={{ width: '4%' }}>ID</th>
                        <th style={{ width: '18%' }}>Tên</th>
                        <th style={{ width: '6%' }}>Giá</th>
                        <th style={{ width: '8%' }}>Ảnh</th>
                        <th style={{ width: '40%' }}>Mô tả</th>
                        <th style={{ width: '8%' }}>Danh mục</th>
                        <th style={{ width: '12%' }}>Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td style={{ textAlign: 'center' }}>{p.id}</td>
                            <td >{p.name}</td>
                            <td style={{ textAlign: 'center' }}>{p.price}</td>
                            <td style={{ textAlign: 'center' }}>
                                {p.image && (
                                    <img src={`http://localhost:8080/uploads/${p.image}`}  width="80" alt="" />
                                )}
                            </td>
                            <td>{p.description}</td>

                            <td style={{ textAlign: 'center' }}>
                                { categories.find(c => c.id === p.categoryId)?.name }
                            </td>
                            
                            <td style={{ textAlign: 'center', padding: "5px" }}>
                                <button onClick={() => handleEdit(p)} style={{ marginRight: "5px" }}>
                                    Sửa
                                </button>

                                <button onClick={() => handleDelete(p.id)}>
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

export default ProductAdmin;