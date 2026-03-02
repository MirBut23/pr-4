import React, { useState, useEffect } from 'react';
import { api } from './api';
import ProductItem from './components/ProductItem';
import './App.css';

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await api.getProducts();
            setProducts(data);
        } catch (error) {
            console.error('Ошибка загрузки:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Удалить товар?')) {
            try {
                await api.deleteProduct(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                console.error('Ошибка удаления:', error);
            }
        }
    };

    const handleEdit = (product) => {
        // Пока просто заглушка
        console.log('Редактировать:', product);
    };

    return (
        <div className="App">
            <header className="header">
                <h1>🛒 Интернет-магазин</h1>
            </header>
            <main className="container">
                {loading ? (
                    <p>Загрузка...</p>
                ) : (
                    <div className="products-list">
                        {products.map(product => (
                            <ProductItem 
                                key={product.id}
                                product={product}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;