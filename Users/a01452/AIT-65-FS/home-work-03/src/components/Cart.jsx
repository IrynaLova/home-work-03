import { useState } from "react";

function Cart({ products, onRemove, onEdit }) {
    return (
        <table style={tableStyle}>
            <thead>
            <tr>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Название товара</th>
                <th style={thStyle}>Действия</th>
            </tr>
            </thead>
            <tbody>
            {products.map((p, index) => (
                <CartItem
                    key={p.id}
                    index={index + 1}
                    product={p}
                    onRemove={onRemove}
                    onEdit={onEdit}
                />
            ))}
            </tbody>
        </table>
    );
}

function CartItem({ product, index, onRemove, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(product.name);

    const saveEdit = () => {
        onEdit(product.id, newName);
        setIsEditing(false);
    };

    return (
        <tr>
            <td style={tdStyle}>{index}</td>
            <td style={tdStyle}>
                {isEditing ? (
                    <input
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        style={{ padding: "5px", fontSize: "16px" }}
                    />
                ) : (
                    product.name
                )}
            </td>
            <td style={tdStyle}>
                {isEditing ? (
                    <button style={editBtn} onClick={saveEdit} title="Сохраняем! 💾">
                        💾 Сохранить
                    </button>
                ) : (
                    <button
                        style={editBtn}
                        onClick={() => setIsEditing(true)}
                        title="Хочешь поменять название? ✏️"
                    >
                        ✏️ Редактировать
                    </button>
                )}
                <button
                    style={deleteBtn}
                    onClick={() => onRemove(product.id)}
                    title="Только без слёз! 😢"
                >
                    ❌ Удалить
                </button>
            </td>
        </tr>
    );
}

// 🎨 Стили
const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    overflow: "hidden",
};

const thStyle = {
    border: "1px solid #ddd",
    padding: "15px",
    background: "#007bff",
    color: "white",
    textAlign: "left",
    fontSize: "18px",
};

const tdStyle = {
    border: "1px solid #ddd",
    padding: "15px",
    fontSize: "16px",
};

const editBtn = {
    backgroundColor: "#ffc107",
    border: "none",
    padding: "8px 15px",
    marginRight: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
};

const deleteBtn = {
    backgroundColor: "#dc3545",
    border: "none",
    padding: "8px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    color: "white",
};

export default Cart;
