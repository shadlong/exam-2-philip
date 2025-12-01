'use client';

import React, { useState, useEffect } from 'react';
import DashboardClient from './DashboardClient';

interface Book {
  id: number;
  title: string;
  price: number;
  brand: string;
  category: string;
  thumbnail: string;
}

interface Category {
  slug: string;
  name: string;
  url: string;
}

interface ApiResponse {
  products: Book[];
  total: number;
  skip: number;
  limit: number;
}

export default function DashboardPage() {
  const [totalBooks, setTotalBooks] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksResponse, categoriesResponse] = await Promise.all([
          fetch('https://dummyjson.com/products'),
          fetch('https://dummyjson.com/products/categories')
        ]);

        const booksData: ApiResponse = await booksResponse.json();
        const categoriesData: Category[] = await categoriesResponse.json();

        setTotalBooks(booksData.total);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return <DashboardClient totalBooks={totalBooks} categories={categories} />;
}
