import { useState } from "react";

function AddProduct({ onAdd }) {
    const [value, setValue] = useState("");

    const handleAdd = () => {
        if (value.trim() !== "") {
            onAdd(value);
            setValue("");
        } else {
            alert("⚠️ Введите название товара!");
        }
    };

    return (
        <div style={{ marginBottom: "20px", textAlign: "center" }}>
            <input
                type="text"
                placeholder="Введите название товара"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    width: "250px",
                    marginRight: "10px",
                    fontSize: "16px"
                }}
            />
            <button
                onClick={handleAdd}
                style={{
                    padding: "10px 20px",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px"
                }}
                title="Добавь ещё вкусняшек! 😋"
            >
                ➕ Добавить товар
            </button>
        </div>
    );
}

export default AddProduct;
