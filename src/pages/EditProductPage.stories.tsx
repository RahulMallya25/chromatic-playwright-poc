import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductProvider } from '../context/ProductContext';
import { EditProductPage } from './EditProductPage';

const meta = {
  title: 'Pages/EditProductPage',
  component: EditProductPage,
  decorators: [
    (Story) => {
      // Pre-populate with a test product
      const product = { id: '1', name: 'Laptop', price: 999.99, description: 'High-performance laptop' };
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('products', JSON.stringify([product]));
      }
      
      return (
        <MemoryRouter initialEntries={['/products/edit/1']}>
          <ProductProvider>
            <Routes>
              <Route path="/products/edit/:id" element={<Story />} />
            </Routes>
          </ProductProvider>
        </MemoryRouter>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof EditProductPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLongDescription: Story = {
  play: async () => {
    // Update localStorage with long description product
    const product = {
      id: '1',
      name: 'Professional Laptop',
      price: 1999.99,
      description: 'High-performance laptop with advanced features including 32GB RAM, 1TB SSD, dedicated graphics card, and premium build quality.',
    };
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('products', JSON.stringify([product]));
    }
  },
};
