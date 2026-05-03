import { useEffect, useState } from "react";
import axios from "axios";

function CategoryAdmin() {

    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = () => {
        axios.get("http://localhost:8080/api/categories")
            .then(res => setCategories(res.data))
            .catch(err => console.log(err));
    };

    //  thêm
    const handleAdd = () => {
        if (!name) {
            alert("Nhập tên danh mục");
            return;
        }

        axios.post("http://localhost:8080/api/categories", { name })
            .then(() => {
                setName("");
                loadCategories();
            });
    };

    // sửa
    const handleEdit = (c) => {
        setEditingId(c.id);
        setName(c.name);
    };

    // update
    const handleUpdate = () => {
        axios.put(`http://localhost:8080/api/categories/${editingId}`, { name })
            .then(() => {
                setEditingId(null);
                setName("");
                loadCategories();
            });
    };

    // xoá
    const handleDelete = (id) => {
        if (window.confirm("Xoá danh mục?")) {
            axios.delete(`http://localhost:8080/api/categories/${id}`)
                .then(() => loadCategories());
        }
    };

    return (
        <div>
            <h2>Quản lý danh mục</h2>

            {/* FORM */}
            <div style={{ marginBottom: "20px" }}>
                <input
                    placeholder="Tên danh mục"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                {editingId ? (
                    <>
                        <button onClick={handleUpdate}>Cập nhật</button>
                        <button onClick={() => {
                            setEditingId(null);
                            setName("");
                        }}>
                            Huỷ
                        </button>
                    </>
                ) : (
                    <button onClick={handleAdd}>Thêm</button>
                )}
            </div>

            {/* TABLE */}
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th style={{ width: "8%" , padding:'10px'}}>ID</th>
                        <th style={{ width: "60%" , padding:'10px'}}>Tên danh mục</th>
                        <th style={{ width: "10%" , padding:'10px'}}>Số lượng SP</th>
                        <th style={{ width: "10%" , padding:'10px'}}>Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {categories.map(c => (
                        <tr key={c.id}>
                            <td style={{ textAlign: "center" , padding:'5px'}}>{c.id}</td>
                            <td style={{ paddingLeft: "15px" , padding:'5px'}}>{c.name}</td>
                            <td style={{ textAlign: "center" , padding:'5px'}}>{c.totalProducts}</td>
                            <td style={{ textAlign: "center" , padding:'5px'}}>
                                <button onClick={() => handleEdit(c)} style={{ marginRight: "5px" }}>
                                    Sửa
                                </button>
                                <button onClick={() => handleDelete(c.id)}>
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

export default CategoryAdmin;