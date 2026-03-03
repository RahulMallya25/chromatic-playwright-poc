import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export function ListProductsPage() {
  const { products } = useProducts();

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: 'red' }}>Product List</h1>
        <Link to="/products/add">
          <button style={{ padding: '10px 20px' }}>Add New Product</button>
        </Link>
      </div>

      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>No products available. Add your first product!</p>
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Price</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Description</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{product.name}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>${product.price.toFixed(2)}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>{product.description}</td>
                <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                  <Link to={`/products/edit/${product.id}`}>
                    <button style={{ padding: '5px 15px' }}>Edit</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
