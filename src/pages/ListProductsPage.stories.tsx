import type { Meta, StoryObj } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from '../context/ProductContext';
import { ListProductsPage } from './ListProductsPage';

const meta = {
  title: 'Pages/ListProductsPage',
  component: ListProductsPage,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <ProductProvider>
          <Story />
        </ProductProvider>
      </BrowserRouter>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ListProductsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithProducts: Story = {
  decorators: [
    (Story) => {
      // Pre-populate with test data
      const products = [
        { id: '1', name: 'Laptop', price: 999.99, description: 'High-performance laptop' },
        { id: '2', name: 'Mouse', price: 29.99, description: 'Wireless mouse' },
        { id: '3', name: 'Keyboard', price: 79.99, description: 'Mechanical keyboard' },
      ];
      
      // Store in localStorage for the story
      if (typeof window !== 'undefined') {
        localStorage.setItem('products', JSON.stringify(products));
      }
      
      return (
        <BrowserRouter>
          <ProductProvider>
            <Story />
          </ProductProvider>
        </BrowserRouter>
      );
    },
  ],
};
