import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { validateProduct } from '../types/Product';

export function EditProductPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getProduct, updateProduct } = useProducts();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (id) {
      const product = getProduct(id);
      if (product) {
        setName(product.name);
        setPrice(product.price.toString());
        setDescription(product.description);
      } else {
        setNotFound(true);
      }
    }
  }, [id, getProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productData = {
      name,
      price: parseFloat(price),
      description,
    };

    const validation = validateProduct(productData);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    if (id) {
      updateProduct(id, productData);
      navigate('/products');
    }
  };

  if (notFound) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Product Not Found</h1>
        <button onClick={() => navigate('/products')} style={{ padding: '10px 20px', marginTop: '20px' }}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Edit Product</h1>
      
      {errors.length > 0 && (
        <div style={{ color: 'red', marginBottom: '20px' }}>
          {errors.map((error, index) => (
            <div key={index}>{error}</div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>
            Product Name:
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="price" style={{ display: 'block', marginBottom: '5px' }}>
            Price:
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px' }}>
            Description:
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: '100%', padding: '8px', minHeight: '100px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ padding: '10px 20px' }}>
            Update Product
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            style={{ padding: '10px 20px' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
