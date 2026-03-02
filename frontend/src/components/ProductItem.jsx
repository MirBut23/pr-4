import React from 'react';
import './ProductItem.css';

export default function ProductItem({ product, onEdit, onDelete }) {
    return (
        <div className="product-card">
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="description">{product.description}</p>
                <p className="price">{product.price} ₽</p>
                <p className="stock">В наличии: {product.stock}</p>
                {product.rating && <p className="rating">⭐ {product.rating}</p>}
            </div>
            <div className="product-actions">
                <button onClick={() => onEdit(product)}>✏️ Ред.</button>
                <button onClick={() => onDelete(product.id)}>🗑️ Уд.</button>
            </div>
        </div>
    );
}