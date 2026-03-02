const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
const port = 3000;

// Разрешаем запросы с фронтенда
app.use(cors({
    origin: 'http://localhost:3001'
}));

// Для обработки JSON
app.use(express.json());

// База данных товаров (10 штук)
let products = [
    { id: nanoid(6), name: "Ноутбук ASUS", category: "Ноутбуки", description: "Intel Core i5, 8GB RAM", price: 50000, stock: 10 },
    { id: nanoid(6), name: "Смартфон Samsung", category: "Смартфоны", description: "128GB, 6.5 экран", price: 30000, stock: 15 },
    { id: nanoid(6), name: "Наушники Sony", category: "Аудио", description: "Беспроводные", price: 5000, stock: 20 },
    { id: nanoid(6), name: "Планшет iPad", category: "Планшеты", description: "10.2, 64GB", price: 40000, stock: 5 },
    { id: nanoid(6), name: "Клавиатура Logitech", category: "Аксессуары", description: "Проводная", price: 2000, stock: 30 },
    { id: nanoid(6), name: "Монитор LG", category: "Мониторы", description: "24 дюйма, FullHD", price: 15000, stock: 8 },
    { id: nanoid(6), name: "Мышь Razer", category: "Аксессуары", description: "Игровая", price: 3000, stock: 25 },
    { id: nanoid(6), name: "SSD Samsung", category: "Накопители", description: "500GB", price: 6000, stock: 12 },
    { id: nanoid(6), name: "Принтер Canon", category: "Печать", description: "Лазерный", price: 8000, stock: 4 },
    { id: nanoid(6), name: "Роутер TP-Link", category: "Сети", description: "Wi-Fi 5", price: 2500, stock: 7 }
];

// Получить все товары
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Получить один товар
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
        return res.status(404).json({ error: "Товар не найден" });
    }
    res.json(product);
});

// Создать товар
app.post('/api/products', (req, res) => {
    const { name, category, description, price, stock } = req.body;
    
    const newProduct = {
        id: nanoid(6),
        name,
        category,
        description,
        price: Number(price),
        stock: Number(stock)
    };
    
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Обновить товар
app.patch('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
        return res.status(404).json({ error: "Товар не найден" });
    }
    
    const { name, category, description, price, stock } = req.body;
    
    if (name) product.name = name;
    if (category) product.category = category;
    if (description) product.description = description;
    if (price) product.price = Number(price);
    if (stock) product.stock = Number(stock);
    
    res.json(product);
});

// Удалить товар
app.delete('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: "Товар не найден" });
    }
    
    products.splice(index, 1);
    res.status(204).send();
});

// Запуск сервера
app.listen(port, () => {
    console.log(`✅ Сервер запущен на http://localhost:${port}`);
    console.log(`📦 Товаров в базе: ${products.length}`);
});