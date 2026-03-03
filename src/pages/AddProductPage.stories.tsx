import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductProvider } from '../context/ProductContext';
import { AddProductPage } from './AddProductPage';

const meta = {
  title: 'Pages/AddProductPage',
  component: AddProductPage,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/products/add']}>
        <ProductProvider>
          <Story />
        </ProductProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AddProductPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValidationErrors: Story = {
  play: async ({ canvasElement }) => {
    // This story can be used to test validation error states
    // You can add interactions here using @storybook/testing-library
  },
};
