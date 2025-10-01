// FakeStore API integration service
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: number;
  email: string;
  username: string;
  password: string;
  name: {
    firstname: string;
    lastname: string;
  };
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
    geolocation: {
      lat: string;
      long: string;
    };
  };
  phone: string;
}

const BASE_URL = 'https://fakestoreapi.com';

class FakeStoreApiService {
  // Products
  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  }

  async getProduct(id: number): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch products by category');
    return response.json();
  }

  async getCategories(): Promise<string[]> {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  }

  async getLimitedProducts(limit: number): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch limited products');
    return response.json();
  }

  async getSortedProducts(sort: 'asc' | 'desc' = 'asc'): Promise<Product[]> {
    const response = await fetch(`${BASE_URL}/products?sort=${sort}`);
    if (!response.ok) throw new Error('Failed to fetch sorted products');
    return response.json();
  }

  // Users (for authentication simulation)
  async getAllUsers(): Promise<User[]> {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  }

  async getUser(id: number): Promise<User> {
    const response = await fetch(`${BASE_URL}/users/${id}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  }

  // Carts
  async getUserCarts(userId: number) {
    const response = await fetch(`${BASE_URL}/carts/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user carts');
    return response.json();
  }

  async getAllCarts() {
    const response = await fetch(`${BASE_URL}/carts`);
    if (!response.ok) throw new Error('Failed to fetch carts');
    return response.json();
  }

  // Authentication simulation
  async login(username: string, password: string) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });
    if (!response.ok) throw new Error('Failed to login');
    return response.json();
  }
}

export const fakeStoreApi = new FakeStoreApiService();
