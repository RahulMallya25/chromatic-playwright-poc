export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateProduct(product: Partial<Product>): ValidationResult {
  const errors: string[] = [];

  if (!product.name || product.name.trim().length === 0) {
    errors.push('Product name is required');
  }
  if (product.name && product.name.length > 100) {
    errors.push('Product name must be 100 characters or less');
  }
  if (product.price === undefined || product.price < 0) {
    errors.push('Product price must be a positive number');
  }
  if (product.description && product.description.length > 500) {
    errors.push('Product description must be 500 characters or less');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
