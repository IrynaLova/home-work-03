import { useState } from "react";
import AddProduct from "./components/AddProducts.jsx";
import Cart from "./components/Cart.jsx";

function App() {
    const [products, setProducts] = useState([]);

    // Шутки-пасхалки для товаров
    const jokes = {
        "пицца": "🍕 Осторожно: делится на кусочки!",
        "огурец": "🥒 Не забудь про рассол!",
        "шоколад": "🍫 Счастье в плитке!",
        "кекс": "🧁 Сладкая жизнь начинается здесь!",
        "какао": "☕ Осторожно: может согреть душу!",
        "хлеб": "🍞 Хлеб — всему голова, а батон ещё и туловище!",
        "чай": "🍵 Чай — это как обнимашка в кружке.",
        "кофе": "☕ Кофе: жидкий Wi-Fi для мозга!"
    };

    // Универсальные шутки (для любого продукта)
    const randomJokes = [
        "🛒 Этот товар добавлен! Магазин уже ревнует к твоей корзине.",
        "😂 Купи два — получишь второй... за те же деньги!",
        "📦 Осторожно! Этот товар может внезапно исчезнуть ночью.",
        "💡 Кажется, этот товар скоро станет твоим любимым.",
        "😋 Этот товар явно добавлен ради настроения!",
        "🔥 Акция дня: добавь ещё один — и корзина станет тяжелее!"
    ];

    // Функция для случайной шутки
    const getRandomJoke = () =>
        randomJokes[Math.floor(Math.random() * randomJokes.length)];

    // Добавить товар
    const addProduct = (name) => {
        if (name.trim() !== "") {
            setProducts([...products, { id: Date.now(), name }]);

            const lower = name.trim().toLowerCase();
            if (jokes[lower]) {
                alert(jokes[lower]);
            } else {
                alert(getRandomJoke());
            }
        } else {
            alert("🚫 Ты пытаешься добавить воздух? Это слишком дорого!");
        }
    };

    // Удалить товар
    const removeProduct = (id) => {
        setProducts(products.filter((p) => p.id !== id));
    };

    // Изменить товар
    const editProduct = (id, newName) => {
        setProducts(
            products.map((p) => (p.id === id ? { ...p, name: newName } : p))
        );
    };

    return (
        <div style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ textAlign: "center", fontSize: "40px" }}>
                🛒 Моя корзина
            </h1>
            <p style={{ textAlign: "center", color: "#555", fontSize: "18px" }}>
                🧾 В корзине {products.length} товар(ов)
            </p>
            <AddProduct onAdd={addProduct} />
            <Cart products={products} onRemove={removeProduct} onEdit={editProduct} />
        </div>
    );
}

export default App;
